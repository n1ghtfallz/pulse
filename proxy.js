/**
 * Локальный CORS прокси для Яндекс.Музыки
 * Запуск: node proxy.js
 */

const http = require('http');
const https = require('https');
const url = require('url');

const PORT = 3333;

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');
    res.setHeader('Access-Control-Max-Age', '86400');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Get target URL from query
    const parsed = url.parse(req.url, true);
    const target = parsed.query.url;

    if (!target) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing url parameter' }));
        return;
    }

    console.log('Proxying:', target);

    // Parse target
    const targetUrl = new URL(target);

    // Get authorization from request
    const authHeader = req.headers['authorization'] || '';

    // Build options with proper headers for Yandex Music API
    const options = {
        hostname: targetUrl.hostname,
        port: 443,
        path: targetUrl.pathname + targetUrl.search,
        method: req.method,
        timeout: 15000, // 15 second timeout
        headers: {
            'Authorization': authHeader,
            'Accept': 'application/json',
            'Accept-Language': 'ru',
            'Content-Type': 'application/json',
            'User-Agent': 'Yandex-Music-API',
            'X-Yandex-Music-Client': 'YandexMusicDesktop/5.0.0',
            'Host': targetUrl.hostname,
            'Connection': 'close' // Don't keep connection alive
        }
    };

    console.log('Request headers:', { auth: authHeader ? 'Bearer ***' : 'none', host: targetUrl.hostname });

    const proxyReq = https.request(options, (proxyRes) => {
        console.log('Response status:', proxyRes.statusCode);

        // Collect response body for debugging if error
        if (proxyRes.statusCode >= 400) {
            let body = '';
            proxyRes.on('data', chunk => body += chunk);
            proxyRes.on('end', () => {
                console.log('Error response:', body.substring(0, 500));
                res.writeHead(proxyRes.statusCode, {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(body);
            });
        } else {
            res.writeHead(proxyRes.statusCode, {
                ...proxyRes.headers,
                'Access-Control-Allow-Origin': '*'
            });
            proxyRes.pipe(res);
        }
    });

    proxyReq.on('timeout', () => {
        console.error('Request timeout');
        proxyReq.destroy();
        res.writeHead(504, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Gateway timeout' }));
    });

    proxyReq.on('error', (e) => {
        console.error('Proxy error:', e.message);
        res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ error: e.message }));
    });

    proxyReq.end();
});

server.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════╗
║   Pulse CORS Proxy v2.0                      ║
║   http://localhost:${PORT}                       ║
║                                              ║
║   Ready for Yandex Music API requests        ║
╚══════════════════════════════════════════════╝
`);
});
