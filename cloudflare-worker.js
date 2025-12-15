/**
 * Cloudflare Worker - CORS Proxy для Яндекс.Музыки
 * 
 * Как развернуть:
 * 1. Зайди на https://workers.cloudflare.com
 * 2. Создай аккаунт (бесплатно)
 * 3. Нажми "Create a Worker"
 * 4. Вставь этот код
 * 5. Нажми "Save and Deploy"
 * 6. Скопируй URL воркера (например: https://ym-proxy.username.workers.dev)
 * 7. Вставь URL в app.js в массив proxies
 */

export default {
    async fetch(request, env) {
        // Handle CORS preflight
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                    'Access-Control-Allow-Headers': 'Authorization, Content-Type, Accept, X-Requested-With',
                    'Access-Control-Max-Age': '86400',
                }
            });
        }

        const url = new URL(request.url);

        // Get target URL from path or query
        let targetUrl = url.searchParams.get('url');

        if (!targetUrl) {
            // Try to get from path: /api.music.yandex.net/search?...
            const path = url.pathname.slice(1); // Remove leading /
            if (path.startsWith('api.music.yandex.net')) {
                targetUrl = 'https://' + path + url.search;
            }
        }

        if (!targetUrl) {
            return new Response(JSON.stringify({
                error: 'Missing target URL',
                usage: 'Add ?url=<encoded_url> or use path /api.music.yandex.net/...'
            }), {
                status: 400,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                }
            });
        }

        try {
            // Decode URL if needed
            if (targetUrl.includes('%3A')) {
                targetUrl = decodeURIComponent(targetUrl);
            }

            console.log('Proxying:', targetUrl);

            // Forward the request
            const proxyRequest = new Request(targetUrl, {
                method: request.method,
                headers: {
                    'Authorization': request.headers.get('Authorization') || '',
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            const response = await fetch(proxyRequest);

            // Clone response and add CORS headers
            const responseHeaders = new Headers(response.headers);
            responseHeaders.set('Access-Control-Allow-Origin', '*');
            responseHeaders.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            responseHeaders.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');

            return new Response(response.body, {
                status: response.status,
                statusText: response.statusText,
                headers: responseHeaders
            });

        } catch (error) {
            return new Response(JSON.stringify({
                error: error.message
            }), {
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                }
            });
        }
    }
};
