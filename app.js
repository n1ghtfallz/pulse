/**
 * Pulse - Creative Music Player
 */

// Translations
const i18n = {
    ru: {
        // Navigation
        search: 'Поиск',
        queue: 'Очередь',
        myWave: 'Моя волна',
        history: 'История',
        playlists: 'Плейлисты',
        settings: 'Настройки',

        // Player
        selectTrack: 'Выберите трек',
        shuffle: 'Перемешать',
        prev: 'Назад',
        play: 'Воспроизвести',
        next: 'Далее',
        repeat: 'Повтор',

        // Search
        searchPlaceholder: 'Трек, альбом или артист...',
        tracks: 'Треки',
        albums: 'Альбомы',
        artists: 'Артисты',
        findYourMusic: 'Найди свою музыку',
        nothingFound: 'Ничего не найдено',
        searchError: 'Ошибка поиска',

        // Queue
        playbackQueue: 'Очередь воспроизведения',
        queueEmpty: 'Очередь пуста',

        // Wave
        myWaveTitle: 'Моя волна',
        load: 'Загрузить',
        noRecommendations: 'Нет рекомендаций',
        clickLoadForRecs: 'Нажмите "Загрузить" для рекомендаций',

        // History
        historyTitle: 'История',
        historyEmpty: 'История пуста',

        // Playlists
        playlistsTitle: 'Плейлисты',
        playlistLink: 'Ссылка на плейлист ЯМ или ID (users/123/playlists/456)',
        myPlaylists: 'Мои плейлисты',
        loadPlaylistByLink: 'Загрузите плейлист по ссылке',
        favorites: 'Избранное',
        loadFavorites: 'Загрузить избранное',
        clickButtonAbove: 'Нажмите кнопку выше',
        playlistEmpty: 'Плейлист пуст',
        enterLink: 'Введите ссылку',
        invalidLinkFormat: 'Неверный формат ссылки',
        noFavoriteTracks: 'Нет избранных треков',
        loadError: 'Ошибка загрузки',
        playlistLoadError: 'Ошибка загрузки плейлиста',
        loaded: 'Загружено',
        tracksLoaded: 'треков',

        // Settings
        settingsTitle: 'Настройки',
        yandexMusic: 'Яндекс.Музыка',
        oauthToken: 'OAuth Token',
        pasteToken: 'Вставьте токен...',
        save: 'Сохранить',
        logout: 'Выйти',
        orPasteTokenManually: 'или вставьте токен вручную',
        notAuthorized: 'Не авторизован',
        connected: 'Подключено',
        tokenSaved: 'Токен сохранён',
        lastfm: 'Last.fm',
        apiKey: 'API Key',
        secret: 'Secret',
        interface: 'Интерфейс',
        bwMode: 'Ч/Б режим',
        visualizer: 'Визуализатор',
        crossfade: 'Кроссфейд',
        language: 'Язык',

        // OAuth
        loginViaYandex: 'Войти через Яндекс',
        welcomeToPulse: 'Добро пожаловать в Pulse',
        loginDescription: 'Войдите через Яндекс, чтобы получить доступ к миллионам треков, плейлистам и персональным рекомендациям',
        skipLocalOnly: 'Пропустить (только локальные файлы)',
        authSuccess: 'Успешная авторизация!',
        authWindowClosed: 'Окно авторизации закрыто',
        tokenNotReceived: 'Токен не получен',
        authTimeout: 'Время авторизации истекло',
        tryingRedirect: 'Попробуем перенаправление...',
        loggedOut: 'Вы вышли из аккаунта',

        // Lyrics
        lyrics: 'Текст песни',
        loading: 'Загрузка...',
        lyricsNotFound: 'Текст не найден',
        bioNotFound: 'Биография не найдена',

        // Toasts
        added: 'Добавлено',
        saved: 'Сохранено',
        error: 'Ошибка',
        needToken: 'Нужен токен',
        addToken: 'Добавь токен',
        nothing: 'Ничего',

        // Misc
        local: 'Локальный',
        artist: 'Артист',
        // New
        fullscreen: 'На весь экран',
        enterLink: 'Введите ссылку',
        invalidLink: 'Неверный формат ссылки',
        addedToQueue: 'Добавлено в очередь',
        chooseTrack: 'Выберите трек',
        // New
        fullscreen: 'На весь экран',
        enterLink: 'Введите ссылку',
        invalidLink: 'Неверный формат ссылки',
        addedToQueue: 'Добавлено в очередь',
        chooseTrack: 'Выберите трек'
    },
    en: {
        // Navigation
        search: 'Search',
        queue: 'Queue',
        myWave: 'My Wave',
        history: 'History',
        playlists: 'Playlists',
        settings: 'Settings',

        // Player
        selectTrack: 'Select a track',
        shuffle: 'Shuffle',
        prev: 'Previous',
        play: 'Play',
        next: 'Next',
        repeat: 'Repeat',

        // Search
        searchPlaceholder: 'Track, album or artist...',
        tracks: 'Tracks',
        albums: 'Albums',
        artists: 'Artists',
        findYourMusic: 'Find your music',
        nothingFound: 'Nothing found',
        searchError: 'Search error',

        // Queue
        playbackQueue: 'Playback Queue',
        queueEmpty: 'Queue is empty',

        // Wave
        myWaveTitle: 'My Wave',
        load: 'Load',
        noRecommendations: 'No recommendations',
        clickLoadForRecs: 'Click "Load" for recommendations',

        // History
        historyTitle: 'History',
        historyEmpty: 'History is empty',

        // Playlists
        playlistsTitle: 'Playlists',
        playlistLink: 'YM playlist link or ID (users/123/playlists/456)',
        myPlaylists: 'My Playlists',
        loadPlaylistByLink: 'Load playlist by link',
        favorites: 'Favorites',
        loadFavorites: 'Load favorites',
        clickButtonAbove: 'Click button above',
        playlistEmpty: 'Playlist is empty',
        enterLink: 'Enter link',
        invalidLinkFormat: 'Invalid link format',
        noFavoriteTracks: 'No favorite tracks',
        loadError: 'Load error',
        playlistLoadError: 'Playlist load error',
        loaded: 'Loaded',
        tracksLoaded: 'tracks',

        // Settings
        settingsTitle: 'Settings',
        yandexMusic: 'Yandex Music',
        oauthToken: 'OAuth Token',
        pasteToken: 'Paste token...',
        save: 'Save',
        logout: 'Logout',
        orPasteTokenManually: 'or paste token manually',
        notAuthorized: 'Not authorized',
        connected: 'Connected',
        tokenSaved: 'Token saved',
        lastfm: 'Last.fm',
        apiKey: 'API Key',
        secret: 'Secret',
        interface: 'Interface',
        bwMode: 'B/W Mode',
        visualizer: 'Visualizer',
        crossfade: 'Crossfade',
        language: 'Language',

        // OAuth
        loginViaYandex: 'Login via Yandex',
        welcomeToPulse: 'Welcome to Pulse',
        loginDescription: 'Login via Yandex to access millions of tracks, playlists and personalized recommendations',
        skipLocalOnly: 'Skip (local files only)',
        authSuccess: 'Authorization successful!',
        authWindowClosed: 'Authorization window closed',
        tokenNotReceived: 'Token not received',
        authTimeout: 'Authorization timeout',
        tryingRedirect: 'Trying redirect...',
        loggedOut: 'You have logged out',

        // Lyrics
        lyrics: 'Lyrics',
        loading: 'Loading...',
        lyricsNotFound: 'Lyrics not found',
        bioNotFound: 'Biography not found',

        // Toasts
        added: 'Added',
        saved: 'Saved',
        error: 'Error',
        needToken: 'Token required',
        addToken: 'Add token',
        nothing: 'Nothing',

        // Misc
        local: 'Local',
        artist: 'Artist',
        // New
        fullscreen: 'Fullscreen',
        enterLink: 'Enter link',
        invalidLink: 'Invalid link format',
        addedToQueue: 'Added to queue',
        chooseTrack: 'Choose track'
    }
};

// Get current language
let currentLang = localStorage.getItem('pulse_lang') || 'ru';
const t = (key) => i18n[currentLang]?.[key] || i18n.ru[key] || key;

// Store
class Store {
    constructor() {
        this.state = {
            track: null,
            queue: [],
            history: this.get('history', []),
            playing: false,
            shuffle: false,
            repeat: 'none',
            muted: false,
            volume: this.get('volume', 1),
            searchType: 'track',
            token: this.get('token', ''),
            account: this.get('account', null),
            lastfm: this.get('lastfm', {}),
            opts: this.get('opts', { gray: false, vis: true, cross: true }),
            loginSkipped: this.get('loginSkipped', false)
        };
    }
    get(k, d) { try { const v = localStorage.getItem('pulse_' + k); return v ? JSON.parse(v) : d; } catch { return d; } }
    put(k, v) { try { localStorage.setItem('pulse_' + k, JSON.stringify(v)); } catch { } }
    remove(k) { try { localStorage.removeItem('pulse_' + k); } catch { } }
    set(u) { Object.assign(this.state, u); }
    addHistory(id) {
        let h = this.state.history.filter(x => x !== id);
        h.unshift(id);
        this.state.history = h.slice(0, 50);
        this.put('history', this.state.history);
    }
    addQueue(t) { if (!this.state.queue.find(x => x.id === t.id)) this.state.queue.push(t); }
}

// Yandex OAuth
class YandexOAuth {
    constructor(store) {
        this.store = store;
        // Check if running locally (file://) - OAuth won't work
        this.isLocal = window.location.protocol === 'file:';
        // Default client ID - needs to be replaced with your own for production
        this.clientId = '23cabbbdc6cd418abb4b39c32c41195d';
        this.redirectUri = this.isLocal ? 'https://oauth.yandex.ru/verification_code' : window.location.origin + window.location.pathname;
        this.scope = 'login:info login:email login:avatar';
    }

    // Check if OAuth is available
    isOAuthAvailable() {
        return !this.isLocal;
    }

    // Generate OAuth URL for implicit flow (token in URL fragment)
    getAuthUrl() {
        const params = new URLSearchParams({
            response_type: 'token',
            client_id: this.clientId,
            redirect_uri: this.redirectUri,
            scope: this.scope,
            force_confirm: 'yes'
        });
        return `https://oauth.yandex.ru/authorize?${params.toString()}`;
    }

    // Check if we have a token in URL hash (after OAuth redirect)
    checkUrlForToken() {
        const hash = window.location.hash.substring(1);
        if (!hash) return null;

        const params = new URLSearchParams(hash);
        const accessToken = params.get('access_token');
        const error = params.get('error');

        // Clear the hash from URL
        if (accessToken || error) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        if (error) {
            console.error('OAuth error:', error, params.get('error_description'));
            return { error: params.get('error_description') || error };
        }

        if (accessToken) {
            return { token: accessToken };
        }

        return null;
    }

    // Open login in popup window
    openLoginPopup() {
        const width = 500;
        const height = 600;
        const left = (screen.width - width) / 2;
        const top = (screen.height - height) / 2;

        const popup = window.open(
            this.getAuthUrl(),
            'YandexOAuth',
            `width=${width},height=${height},left=${left},top=${top},scrollbars=yes`
        );

        return new Promise((resolve, reject) => {
            const checkInterval = setInterval(() => {
                try {
                    if (popup.closed) {
                        clearInterval(checkInterval);
                        reject(new Error('Окно авторизации закрыто'));
                        return;
                    }

                    // Check if popup is redirected to our page
                    if (popup.location.href.startsWith(this.redirectUri)) {
                        const hash = popup.location.hash.substring(1);
                        popup.close();
                        clearInterval(checkInterval);

                        const params = new URLSearchParams(hash);
                        const accessToken = params.get('access_token');
                        const error = params.get('error');

                        if (error) {
                            reject(new Error(params.get('error_description') || error));
                        } else if (accessToken) {
                            resolve(accessToken);
                        } else {
                            reject(new Error('Токен не получен'));
                        }
                    }
                } catch (e) {
                    // Cross-origin error - popup is on different domain, wait
                }
            }, 500);

            // Timeout after 5 minutes
            setTimeout(() => {
                clearInterval(checkInterval);
                try { popup.close(); } catch (e) { }
                reject(new Error('Время авторизации истекло'));
            }, 300000);
        });
    }

    // Login with redirect (for mobile or when popup blocked)
    loginWithRedirect() {
        window.location.href = this.getAuthUrl();
    }

    // Save token and fetch account info
    async saveToken(token) {
        this.store.set({ token });
        this.store.put('token', token);

        // Fetch account info
        try {
            const account = await this.fetchAccountInfo(token);
            this.store.set({ account });
            this.store.put('account', account);
            return account;
        } catch (e) {
            console.error('Failed to fetch account info:', e);
            return null;
        }
    }

    // Fetch account info from Yandex
    async fetchAccountInfo(token) {
        const response = await fetch('https://login.yandex.ru/info?format=json', {
            headers: {
                'Authorization': `OAuth ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch account info');
        }

        const data = await response.json();
        return {
            id: data.id,
            login: data.login,
            name: data.real_name || data.display_name || data.login,
            avatar: data.default_avatar_id
                ? `https://avatars.yandex.net/get-yapic/${data.default_avatar_id}/islands-200`
                : null,
            email: data.default_email
        };
    }

    // Logout
    logout() {
        this.store.set({ token: '', account: null });
        this.store.remove('token');
        this.store.remove('account');
    }
}

// Audio Engine
class AudioEngine {
    constructor(store) {
        this.store = store;
        this.el = new window.Audio();
        this.el.crossOrigin = 'anonymous';
        this.ctx = null;
        this.analyser = null;

        this.el.addEventListener('timeupdate', () => this.emitTime());
        this.el.addEventListener('ended', () => document.dispatchEvent(new Event('track:end')));
    }

    async init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        const src = this.ctx.createMediaElementSource(this.el);
        src.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
    }

    async play(url) {
        await this.init();
        if (this.ctx.state === 'suspended') await this.ctx.resume();
        this.el.src = url;
        this.el.volume = this.store.state.muted ? 0 : this.store.state.volume;
        await this.el.play();
        this.store.set({ playing: true });
    }

    pause() { this.el.pause(); this.store.set({ playing: false }); }
    toggle() { this.el.paused ? this.el.play().then(() => this.store.set({ playing: true })) : this.pause(); }
    seek(p) { if (this.el.duration) this.el.currentTime = this.el.duration * p; }
    setVol(v) {
        this.store.set({ volume: v, muted: false });
        this.store.put('volume', v);
        this.el.volume = v;
    }
    mute() {
        const m = !this.store.state.muted;
        this.store.set({ muted: m });
        this.el.volume = m ? 0 : this.store.state.volume;
    }

    emitTime() {
        document.dispatchEvent(new CustomEvent('track:time', {
            detail: { cur: this.el.currentTime, total: this.el.duration || 0 }
        }));
    }

    getData() {
        if (!this.analyser) return null;
        const d = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(d);
        return d;
    }

    get time() { return this.el.currentTime; }
}

// API
class API {
    constructor(store) {
        this.store = store;
        this.base = 'https://api.music.yandex.net';

        // Check if we can use local proxy (running from localhost or 127.0.0.1)
        const isLocalhost = window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1' ||
            window.location.protocol === 'file:';

        // CORS proxies - local proxy FIRST (supports Authorization header)
        // Public proxies don't support Authorization header well, so we only use local
        this.proxies = [
            { url: 'http://localhost:3333/?url=', encode: true, supportsAuth: true },
        ];

        // Only add public proxies if not on localhost (they don't work well with auth headers)
        if (!isLocalhost) {
            this.proxies.push(
                { url: 'https://corsproxy.io/?', encode: true, supportsAuth: false },
                { url: 'https://api.allorigins.win/raw?url=', encode: true, supportsAuth: false }
            );
        }

        this.proxyIndex = 0;
        this.workingProxy = null;
    }

    async req(path, method = 'GET', body = null) {
        const token = this.store.state.token;
        if (!token) throw new Error('Нужен токен Яндекс.Музыки');

        if (this.workingProxy !== null) {
            try {
                const result = await this.tryProxy(this.workingProxy, path, token, method, body);
                if (result) return result;
            } catch (e) {
                if (e.message.includes('токен') || e.message.includes('Доступ')) throw e;
                this.workingProxy = null;
            }
        }

        let lastError = null;

        for (let i = 0; i < this.proxies.length; i++) {
            if (i === this.workingProxy) continue;
            try {
                const result = await this.tryProxy(i, path, token, method, body);
                if (result) {
                    this.workingProxy = i;
                    return result;
                }
            } catch (e) {
                if (e.message.includes('токен') || e.message.includes('Доступ') || e.message.includes('Неверный')) throw e;
                lastError = e;
            }
        }
        throw lastError || new Error('Все прокси недоступны');
    }

    async tryProxy(idx, path, token, method = 'GET', body = null) {
        const proxy = this.proxies[idx];
        const fullUrl = this.base + path;
        const url = proxy.encode ? proxy.url + encodeURIComponent(fullUrl) : proxy.url + fullUrl;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const options = {
            method: method,
            headers: {
                'Authorization': 'OAuth ' + token,
                'Accept': 'application/json'
            },
            signal: controller.signal
        };

        if (body) {
            options.headers['Content-Type'] = 'application/x-www-form-urlencoded';
            options.body = body;
        }

        try {
            const r = await fetch(url, options);
            clearTimeout(timeoutId);

            if (r.ok) {
                const data = await r.json();
                return data;
            }

            if (r.status === 401) throw new Error(t('needToken') + ' (401)');
            if (r.status === 403) throw new Error(currentLang === 'en' ? 'Access denied' : 'Доступ запрещён');
            if (r.status === 400) throw new Error(currentLang === 'en' ? 'Invalid request' : 'Неверный запрос');

            throw new Error(`HTTP ${r.status}`);
        } catch (e) {
            clearTimeout(timeoutId);
            if (e.name === 'AbortError') throw new Error('Таймаут');
            throw e;
        }
    }

    async search(q, type) {
        return (await this.req(`/search?text=${encodeURIComponent(q)}&type=${type}&page=0`)).result;
    }

    async trackUrl(id) {
        const info = await this.req(`/tracks/${id}/download-info`);
        const item = info.result?.find(x => x.codec === 'mp3') || info.result?.[0];
        if (!item) throw new Error('No URL');
        const r = await fetch(item.downloadInfoUrl + '&format=json');
        const d = await r.json();
        return `https://${d.host}/get-mp3/${this.sign(d.path, d.s)}/${d.ts}${d.path}`;
    }

    async lyrics(id) {
        try {
            const data = await this.req(`/tracks/${id}/supplement`);
            return data.result?.lyrics?.fullLyrics;
        } catch { return null; }
    }

    async artist(id) { return (await this.req(`/artists/${id}`)).result; }
    async artistBio(id) { try { return (await this.req(`/artists/${id}/brief-info`)).result?.artist?.description?.text; } catch { return null; } }
    async wave() { return (await this.req('/rotor/station/user:onyourwave/tracks')).result?.sequence?.map(x => x.track) || []; }

    async like(id) {
        const acc = await this.account();
        const uid = acc?.account?.uid;
        if (!uid) throw new Error('UID not found');
        return this.req(`/users/${uid}/likes/tracks/add`, 'POST', `track-ids=${id}`);
    }

    // Account info
    async account() {
        const data = await this.req('/account/status');
        return data.result;
    }

    // Get user's liked tracks
    async getLikes() {
        const acc = await this.account();
        const uid = acc?.account?.uid;
        if (!uid) throw new Error('Не удалось получить UID');
        const data = await this.req(`/users/${uid}/likes/tracks`);
        const trackIds = data.result?.library?.tracks?.map(t => t.id) || [];
        if (!trackIds.length) return [];
        // Fetch track details
        const tracksData = await this.req(`/tracks?track-ids=${trackIds.slice(0, 50).join(',')}`);
        return tracksData.result || [];
    }

    // Get playlist by owner and kind
    async getPlaylist(uid, kind) {
        const data = await this.req(`/users/${uid}/playlists/${kind}`);
        return data.result;
    }

    // Get playlist tracks
    async getPlaylistTracks(uid, kind) {
        const pl = await this.getPlaylist(uid, kind);
        if (!pl?.tracks?.length) return { playlist: pl, tracks: [] };
        const trackIds = pl.tracks.map(t => t.id || t.track?.id).filter(Boolean);
        if (!trackIds.length) return { playlist: pl, tracks: [] };
        const tracksData = await this.req(`/tracks?track-ids=${trackIds.join(',')}`);
        return { playlist: pl, tracks: tracksData.result || [] };
    }

    // Parse playlist URL
    parsePlaylistUrl(url) {
        // Formats: 
        // https://music.yandex.ru/users/123/playlists/456
        // users/123/playlists/456
        const match = url.match(/users\/(\d+)\/playlists\/(\d+)/);
        if (match) return { uid: match[1], kind: match[2] };
        return null;
    }

    cover(uri, sz = '200x200') { return uri ? `https://${uri.replace('%%', sz)}` : null; }


    sign(path, s) {
        const str = 'XGRlBW9FXlekgbPrRHuSiA' + path.slice(1) + s;
        // Simple MD5
        const rl = (x, n) => (x << n) | (x >>> (32 - n));
        const au = (x, y) => {
            const x4 = x & 0x80000000, y4 = y & 0x80000000;
            const x8 = x & 0x40000000, y8 = y & 0x40000000;
            const r = (x & 0x3FFFFFFF) + (y & 0x3FFFFFFF);
            if (x8 & y8) return r ^ 0x80000000 ^ x4 ^ y4;
            if (x8 | y8) return r & 0x40000000 ? r ^ 0xC0000000 ^ x4 ^ y4 : r ^ 0x40000000 ^ x4 ^ y4;
            return r ^ x4 ^ y4;
        };
        const F = (x, y, z) => (x & y) | (~x & z);
        const G = (x, y, z) => (x & z) | (y & ~z);
        const H = (x, y, z) => x ^ y ^ z;
        const I = (x, y, z) => y ^ (x | ~z);

        const pad = str + String.fromCharCode(128) + '\0'.repeat((str.length % 64 < 56 ? 55 : 119) - str.length % 64);
        const x = [];
        for (let i = 0; i < pad.length; i += 4)
            x.push(pad.charCodeAt(i) | (pad.charCodeAt(i + 1) << 8) | (pad.charCodeAt(i + 2) << 16) | (pad.charCodeAt(i + 3) << 24));
        x.push((str.length * 8) & 0xFFFFFFFF, 0);

        let [a, b, c, d] = [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476];
        const S = [[7, 12, 17, 22], [5, 9, 14, 20], [4, 11, 16, 23], [6, 10, 15, 21]];
        const T = [0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501, 0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821, 0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8, 0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a, 0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70, 0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665, 0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1, 0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391];

        for (let k = 0; k < x.length; k += 16) {
            const [oA, oB, oC, oD] = [a, b, c, d];
            for (let i = 0; i < 64; i++) {
                let f, g;
                if (i < 16) { f = F; g = i; }
                else if (i < 32) { f = G; g = (5 * i + 1) % 16; }
                else if (i < 48) { f = H; g = (3 * i + 5) % 16; }
                else { f = I; g = (7 * i) % 16; }
                const tmp = d; d = c; c = b;
                b = au(b, rl(au(au(a, f(b, c, d)), au(x[k + g] || 0, T[i])), S[Math.floor(i / 16)][i % 4]));
                a = tmp;
            }
            a = au(a, oA); b = au(b, oB); c = au(c, oC); d = au(d, oD);
        }

        const hex = v => [...Array(4)].map((_, i) => ((v >>> (i * 8)) & 255).toString(16).padStart(2, '0')).join('');
        return hex(a) + hex(b) + hex(c) + hex(d);
    }
}

// UI Helpers
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function fmt(s) {
    if (!s || !isFinite(s)) return '0:00';
    return Math.floor(s / 60) + ':' + Math.floor(s % 60).toString().padStart(2, '0');
}

// App
class App {
    constructor() {
        this.store = new Store();
        this.api = new API(this.store);
        this.audio = new AudioEngine(this.store);
        this.oauth = new YandexOAuth(this.store);
        this.init();
    }

    async init() {
        // Check for OAuth token in URL (after redirect)
        const oauthResult = this.oauth.checkUrlForToken();
        if (oauthResult) {
            if (oauthResult.token) {
                await this.oauth.saveToken(oauthResult.token);
                this.toast(t('authSuccess'));
            } else if (oauthResult.error) {
                this.toast(t('error') + ': ' + oauthResult.error);
            }
        }

        this.loadOpts();
        this.applyLanguage();
        this.bind();
        this.bindOAuth();
        this.bindLanguage();
        this.bindAudio();
        this.vis();
        this.drop();
        this.updateVol();
        this.updateAccountStatus();

        // Show login modal if no token and not skipped
        if (!this.store.state.token && !this.store.state.loginSkipped) {
            setTimeout(() => this.showLoginModal(), 500);
        }
    }

    loadOpts() {
        const { opts, token, lastfm } = this.store.state;
        $('optGray').checked = opts.gray;
        $('optVis').checked = opts.vis;
        $('optCross').checked = opts.cross;
        if (opts.gray) document.body.classList.add('gray');
        if (token) $('tokenInput').value = '••••••••';
        // Load Last.fm data
        if (lastfm.key) $('lfmKey').value = lastfm.key;
        if (lastfm.secret) $('lfmSecret').value = '••••••••';
        // Set language selector
        $('langSelect').value = currentLang;
    }

    // Language handling
    bindLanguage() {
        $('langSelect').addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('pulse_lang', currentLang);
            this.applyLanguage();
            this.toast(currentLang === 'en' ? 'Language changed' : 'Язык изменён');
        });
    }

    applyLanguage() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key && t(key)) {
                el.textContent = t(key);
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key && t(key)) {
                el.placeholder = t(key);
            }
        });

        // Update specific elements
        const searchInput = $('searchInput');
        if (searchInput) searchInput.placeholder = t('searchPlaceholder');

        const playlistUrl = $('playlistUrl');
        if (playlistUrl) playlistUrl.placeholder = t('playlistLink');

        const tokenInput = $('tokenInput');
        if (tokenInput && !tokenInput.value.includes('•')) {
            tokenInput.placeholder = t('pasteToken');
        }

        // Update page title based on current track or default
        const trackTitle = $('trackTitle');
        if (trackTitle && trackTitle.textContent === 'Выберите трек' || trackTitle.textContent === 'Select a track') {
            trackTitle.textContent = t('selectTrack');
        }
    }

    // OAuth bindings
    bindOAuth() {
        // Login button in settings
        $('yandexLogin').addEventListener('click', () => this.handleYandexLogin());

        // Login modal buttons
        $('loginModalBtn').addEventListener('click', () => this.handleYandexLogin());
        $('skipLoginBtn').addEventListener('click', () => this.skipLogin());

        // Logout button
        $('logoutBtn').addEventListener('click', () => this.handleLogout());

        // Close login overlay on outside click
        $('loginOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'loginOverlay') {
                this.hideLoginModal();
            }
        });
    }

    async handleYandexLogin() {
        // Yandex Music requires a token from their official app
        // We use the known client_id from Yandex Music for Windows
        const yandexMusicClientId = '23cabbbdc6cd418abb4b39c32c41195d';
        const tokenUrl = `https://oauth.yandex.ru/authorize?response_type=token&client_id=${yandexMusicClientId}`;

        window.open(tokenUrl, '_blank');

        // Show detailed instructions
        const msgRu = `После входа в Яндекс, скопируйте токен из URL (access_token=...) и вставьте в Настройках`;
        const msgEn = `After logging into Yandex, copy the token from URL (access_token=...) and paste in Settings`;

        this.toast(currentLang === 'en' ? msgEn : msgRu);
        this.hideLoginModal();
        this.view('settings');
    }

    handleLogout() {
        this.oauth.logout();
        this.updateAccountStatus();
        $('tokenInput').value = '';
        this.toast(t('loggedOut'));
    }

    skipLogin() {
        this.store.set({ loginSkipped: true });
        this.store.put('loginSkipped', true);
        this.hideLoginModal();
    }

    showLoginModal() {
        $('loginOverlay').classList.add('show');
    }

    hideLoginModal() {
        $('loginOverlay').classList.remove('show');
    }

    updateAccountStatus() {
        const { token, account } = this.store.state;
        const statusEl = $('accountStatus');
        const logoutBtn = $('logoutBtn');
        const loginBtn = $('yandexLogin');

        if (token && account) {
            // Show logged in state
            const initial = account.name ? account.name.charAt(0).toUpperCase() : '?';
            statusEl.innerHTML = `
                <div class="account-logged">
                    <div class="account-avatar">
                        ${account.avatar ? `<img src="${account.avatar}" alt="">` : initial}
                    </div>
                    <div class="account-info">
                        <div class="account-name">${account.name || account.login}</div>
                        <div class="account-login">@${account.login}</div>
                    </div>
                    <span class="account-badge">Plus</span>
                </div>
            `;
            logoutBtn.style.display = 'block';
            loginBtn.style.display = 'none';
            $('tokenInput').value = '••••••••';
        } else if (token) {
            // Token exists but no account info (manual token)
            statusEl.innerHTML = `
                <div class="account-logged">
                    <div class="account-avatar">🎵</div>
                    <div class="account-info">
                        <div class="account-name">${t('connected')}</div>
                        <div class="account-login">${t('tokenSaved')}</div>
                    </div>
                </div>
            `;
            logoutBtn.style.display = 'block';
            loginBtn.style.display = 'none';
        } else {
            // Not logged in
            statusEl.innerHTML = `
                <div class="account-not-logged">
                    <p class="status-text">${t('notAuthorized')}</p>
                </div>
            `;
            logoutBtn.style.display = 'none';
            loginBtn.style.display = 'flex';
        }
    }

    bind() {
        // Tabs
        $$('.tab').forEach(t => t.addEventListener('click', () => this.view(t.dataset.view)));

        // Search
        let st;
        $('searchInput').addEventListener('input', e => {
            clearTimeout(st);
            st = setTimeout(() => this.search(e.target.value), 400);
        });

        $$('.pill').forEach(p => p.addEventListener('click', () => {
            $$('.pill').forEach(x => x.classList.remove('active'));
            p.classList.add('active');
            this.store.set({ searchType: p.dataset.type });
            const q = $('searchInput').value;
            if (q) this.search(q);
        }));

        // Controls
        $('playBtn').addEventListener('click', () => this.audio.toggle());
        $('prevBtn').addEventListener('click', () => this.prev());
        $('nextBtn').addEventListener('click', () => this.next());
        $('shuffleBtn').addEventListener('click', () => this.shuffle());
        $('repeatBtn').addEventListener('click', () => this.repeat());

        // Progress
        const prog = $('progressBar');
        let drag = false;
        const setP = e => {
            const r = prog.getBoundingClientRect();
            const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
            this.audio.seek(p);
        };
        prog.addEventListener('mousedown', e => { drag = true; setP(e); });
        document.addEventListener('mousemove', e => { if (drag) setP(e); });
        document.addEventListener('mouseup', () => drag = false);

        // Volume
        $('volBtn').addEventListener('click', () => {
            this.audio.mute();
            this.updateVol();
        });

        const vol = $('volBar');
        let vdrag = false;
        const setV = e => {
            const r = vol.getBoundingClientRect();
            this.audio.setVol(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
            this.updateVol();
        };
        vol.addEventListener('mousedown', e => { vdrag = true; setV(e); });
        document.addEventListener('mousemove', e => { if (vdrag) setV(e); });
        document.addEventListener('mouseup', () => vdrag = false);

        // Extras
        $('likeBtn').addEventListener('click', () => this.like());
        $('lyricsBtn').addEventListener('click', () => this.lyrics());

        // Modals
        $('closeLyrics').addEventListener('click', () => $('lyricsModal').classList.remove('show'));
        $('closeArtist').addEventListener('click', () => $('artistModal').classList.remove('show'));
        $('lyricsModal').addEventListener('click', e => { if (e.target.id === 'lyricsModal') $('lyricsModal').classList.remove('show'); });
        $('artistModal').addEventListener('click', e => { if (e.target.id === 'artistModal') $('artistModal').classList.remove('show'); });

        // Wave
        $('loadWave').addEventListener('click', () => this.loadWave());

        // Settings
        $('saveToken').addEventListener('click', () => this.saveToken());
        $('saveLastfm').addEventListener('click', () => this.saveLfm());
        $('optGray').addEventListener('change', e => {
            document.body.classList.toggle('gray', e.target.checked);
            this.saveOpt('gray', e.target.checked);
            // Re-apply current track cover to background if turning off gray mode
            if (!this.store.state.opts.gray) this.updatePlayer(this.store.state.track);
        });
        $('optVis').addEventListener('change', e => this.saveOpt('vis', e.target.checked));
        $('optCross').addEventListener('change', e => this.saveOpt('cross', e.target.checked));

        // Fullscreen
        $('fsBtn').addEventListener('click', () => this.toggleFullscreen());

        // Playlists
        $('importPlaylist').addEventListener('click', () => this.importPlaylist());
        $('loadLikes').addEventListener('click', () => this.loadLikes());

        // Enter key for playlist import
        $('playlistUrl').addEventListener('keypress', e => {
            if (e.key === 'Enter') this.importPlaylist();
        });

        // Track artist click
        $('trackArtist').addEventListener('click', () => {
            const id = $('trackArtist').dataset.aid;
            if (id) this.showArtist(id);
        });

        // Delegated
        document.addEventListener('click', e => {
            const row = e.target.closest('.row');
            const add = e.target.closest('.row-add');
            const sub = e.target.closest('.row-sub');
            const card = e.target.closest('.card');

            if (add && row) {
                e.stopPropagation();
                try {
                    const trackData = JSON.parse(decodeURIComponent(row.dataset.t));
                    this.store.addQueue(trackData);
                    this.toast('Добавлено');
                } catch (err) { console.error('Parse error:', err); }
            } else if (sub?.dataset.aid) {
                e.stopPropagation();
                this.showArtist(sub.dataset.aid);
            } else if (row) {
                try {
                    const trackData = JSON.parse(decodeURIComponent(row.dataset.t));
                    this.play(trackData);
                } catch (err) { console.error('Parse error:', err); }
            } else if (card?.dataset.type === 'artist') {
                this.showArtist(card.dataset.id);
            }
        });
    }

    bindAudio() {
        document.addEventListener('track:time', e => {
            const { cur, total } = e.detail;
            $('curTime').textContent = fmt(cur);
            $('totalTime').textContent = fmt(total);
            const p = total ? (cur / total) * 100 : 0;
            $('progressFill').style.width = p + '%';
            $('progressDot').style.left = p + '%';
        });

        document.addEventListener('track:end', () => this.next());
    }

    vis() {
        const c = $('visualizer');
        const ctx = c.getContext('2d');

        const resize = () => {
            c.width = c.offsetWidth * devicePixelRatio;
            c.height = c.offsetHeight * devicePixelRatio;
        };
        resize();
        window.addEventListener('resize', resize);

        // Switch modes on click
        c.addEventListener('click', () => {
            const modes = ['bars', 'wave', 'circle'];
            const cur = this.store.state.opts.visMode || 'bars';
            const next = modes[(modes.indexOf(cur) + 1) % modes.length];
            this.saveOpt('visMode', next);
            this.toast('Visualizer: ' + next);
        });

        const draw = () => {
            requestAnimationFrame(draw);
            ctx.clearRect(0, 0, c.width, c.height);

            if (!this.store.state.opts.vis || !this.store.state.playing) return;

            const d = this.audio.getData();
            if (!d) return;

            const mode = this.store.state.opts.visMode || 'bars';
            const h = c.height / 256;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 2;

            if (mode === 'bars') {
                const bars = 64;
                const w = c.width / bars;
                for (let i = 0; i < bars; i++) {
                    const idx = Math.floor(i * d.length / bars);
                    const val = d[idx] * h;
                    ctx.fillRect(i * w, c.height - val, w - 2, val);
                }
            } else if (mode === 'wave') {
                ctx.beginPath();
                for (let i = 0; i < c.width; i += 4) {
                    const idx = Math.floor(i * d.length / c.width);
                    const val = d[idx] * h;
                    const y = c.height - val;
                    if (i === 0) ctx.moveTo(i, y);
                    else ctx.lineTo(i, y);
                }
                ctx.stroke();
            } else if (mode === 'circle') {
                const cx = c.width / 2;
                const cy = c.height / 2;
                const r = Math.min(cx, cy) - 20;
                ctx.beginPath();
                for (let i = 0; i < d.length; i++) {
                    const val = d[i] * h * 0.5;
                    const ang = (i / d.length) * Math.PI * 2;
                    const x = cx + Math.cos(ang) * (r + val);
                    const y = cy + Math.sin(ang) * (r + val);
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.stroke();
            }
        };
        draw();
    }

    drop() {
        const z = $('dropZone');
        ['dragenter', 'dragover'].forEach(e => z.addEventListener(e, ev => { ev.preventDefault(); z.classList.add('drag'); }));
        ['dragleave', 'drop'].forEach(e => z.addEventListener(e, () => z.classList.remove('drag')));

        z.addEventListener('drop', e => {
            e.preventDefault();
            [...e.dataTransfer.files].filter(f => f.type === 'audio/mpeg').forEach(f => {
                this.store.addQueue({
                    id: 'local_' + Date.now(),
                    title: f.name.replace('.mp3', ''),
                    artists: [{ name: 'Локальный', id: null }],
                    isLocal: true,
                    localUrl: URL.createObjectURL(f)
                });
            });
            this.toast('Добавлено');
        });

        z.addEventListener('click', () => {
            const inp = document.createElement('input');
            inp.type = 'file';
            inp.accept = '.mp3';
            inp.multiple = true;
            inp.onchange = e => {
                [...e.target.files].forEach(f => {
                    this.store.addQueue({
                        id: 'local_' + Date.now(),
                        title: f.name.replace('.mp3', ''),
                        artists: [{ name: 'Локальный', id: null }],
                        isLocal: true,
                        localUrl: URL.createObjectURL(f)
                    });
                });
                this.toast('Добавлено');
            };
            inp.click();
        });
    }

    updateVol() {
        const { volume, muted } = this.store.state;
        $('volFill').style.width = (muted ? 0 : volume * 100) + '%';
        $('volBtn').classList.toggle('muted', muted);
    }

    view(name) {
        $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
        $$('.view').forEach(v => v.classList.toggle('active', v.id === 'v-' + name));

        if (name === 'queue') this.renderQueue();
        if (name === 'history') this.loadHistory();
    }

    skeleton(el, n = 5) {
        el.innerHTML = Array(n).fill(`
            <div class="skel-row">
                <div class="skel skel-img"></div>
                <div class="skel-text"><div class="skel skel-t"></div><div class="skel skel-s"></div></div>
            </div>
        `).join('');
    }

    rowHTML(t) {
        const img = this.api.cover(t.coverUri || t.albums?.[0]?.coverUri);
        const artists = t.artists?.map(a => a.name).join(', ') || '—';
        const now = this.store.state.track?.id === t.id;
        const trackId = t.id?.toString().split(':')[0] || t.id; // Handle "123:456" format

        // Safely encode track data
        const safeData = encodeURIComponent(JSON.stringify({
            id: trackId,
            title: t.title,
            artists: t.artists,
            coverUri: t.coverUri || t.albums?.[0]?.coverUri,
            durationMs: t.durationMs,
            albums: t.albums,
            isLocal: t.isLocal,
            localUrl: t.localUrl
        }));

        return `
            <div class="row ${now ? 'now' : ''}" data-t="${safeData}">
                <div class="row-img">${img ? `<img src="${img}">` : ''}</div>
                <div class="row-info">
                    <div class="row-name">${t.title || '—'}</div>
                    <div class="row-sub" data-aid="${t.artists?.[0]?.id || ''}">${artists}</div>
                </div>
                <span class="row-dur">${fmt(t.durationMs / 1000)}</span>
                <button class="row-add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
            </div>
        `;
    }

    cards(el, items, isArtist = false) {
        if (!items?.length) return el.innerHTML = '<div class="empty"><p>Ничего</p></div>';
        el.innerHTML = `<div class="cards-grid">${items.map(item => {
            const img = this.api.cover(isArtist ? item.cover?.uri : item.coverUri);
            return `
                <div class="card" data-id="${item.id}" data-type="${isArtist ? 'artist' : 'album'}">
                    <div class="card-img ${isArtist ? 'round' : ''}">${img ? `<img src="${img}">` : ''}</div>
                    <div class="card-name">${isArtist ? item.name : item.title}</div>
                    ${!isArtist ? `<div class="card-sub">${item.artists?.map(a => a.name).join(', ') || ''}</div>` : ''}
                </div>
            `;
        }).join('')}</div>`;
    }

    async search(q) {
        const wrap = document.querySelector('#v-search .search-wrap');

        if (!q.trim()) {
            wrap.classList.remove('loading');
            return $('searchList').innerHTML = '<div class="empty"><p>Найди свою музыку</p></div>';
        }
        if (!this.store.state.token) return this.toast('Добавь токен');

        // Show loading animation
        wrap.classList.add('loading');
        this.skeleton($('searchList'));

        try {
            const r = await this.api.search(q, this.store.state.searchType);
            const type = this.store.state.searchType;

            if (type === 'track') {
                const tracks = r.tracks?.results || [];
                $('searchList').innerHTML = tracks.length ? tracks.map(t => this.rowHTML(t)).join('') : '<div class="empty"><p>Ничего не найдено</p></div>';
            } else if (type === 'album') {
                this.cards($('searchList'), r.albums?.results);
            } else {
                this.cards($('searchList'), r.artists?.results, true);
            }
        } catch (e) {
            this.toast(e.message);
            $('searchList').innerHTML = '<div class="empty"><p>Ошибка поиска</p></div>';
        } finally {
            wrap.classList.remove('loading');
        }
    }


    async play(t) {
        this.store.set({ track: t });
        this.store.addHistory(t.id);
        this.store.addQueue(t);
        this.updatePlayer(t);

        try {
            const url = t.isLocal ? t.localUrl : await this.api.trackUrl(t.id);
            await this.audio.play(url);
            $('playBtn').classList.add('playing');
        } catch (e) {
            this.toast('Ошибка');
        }
    }

    // Parse playlist URL
    parsePlaylistUrl(url) {
        // Formats: 
        // music.yandex.ru/users/user/playlists/123
        // music.yandex.ru/album/123
        const playlistMatch = url.match(/users\/([^\/]+)\/playlists\/(\d+)/);
        if (playlistMatch) return { uid: playlistMatch[1], kind: playlistMatch[2] };

        const albumMatch = url.match(/album\/(\d+)/);
        if (albumMatch) return { albumId: albumMatch[1] };

        return null;
    }

    // Import playlist by URL
    async importPlaylist() {
        const url = $('playlistUrl').value.trim();
        if (!url) return this.toast(t('enterLink') || 'Введите ссылку');
        if (!this.store.state.token) return this.toast(t('needToken'));

        const parsed = this.api.parsePlaylistUrl(url);
        if (!parsed) return this.toast(t('invalidLink') || 'Неверный формат ссылки');

        this.skeleton($('myPlaylists'));

        try {
            let tracks = [];
            if (parsed.albumId) {
                // Fetch album
                const album = await this.api.req(`/albums/${parsed.albumId}/with-tracks`);
                tracks = album.result?.volumes?.[0] || [];
            } else {
                // Fetch playlist
                const { playlist, tracks: plTracks } = await this.api.getPlaylistTracks(parsed.uid, parsed.kind);
                tracks = plTracks;
            }

            if (!tracks.length) {
                $('myPlaylists').innerHTML = '<div class="empty"><p>Пусто</p></div>';
                return;
            }

            // Add all to queue
            tracks.forEach(t => this.store.addQueue(t));
            this.renderQueue(); // Update queue UI
            this.toast(t('addedToQueue') || 'Добавлено в очередь');
            $('playlistUrl').value = '';
        } catch (e) {
            console.error(e);
            this.toast(t('error') || 'Ошибка');
            $('myPlaylists').innerHTML = '<div class="empty"><p>Ошибка</p></div>';
        }
    }

    updatePlayer(t) {
        $('trackTitle').textContent = t?.title || t('chooseTrack') || 'Выберите трек';
        $('trackArtist').textContent = t?.artists?.map(a => a.name).join(', ') || '—';
        $('trackArtist').dataset.aid = t?.artists?.[0]?.id || '';

        const img = this.api.cover(t?.coverUri || t?.albums?.[0]?.coverUri, '400x400');
        $('mainCover').innerHTML = img
            ? `<img src="${img}">`
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;

        // Only update background if NOT in B/W mode
        if (!this.store.state.opts.gray) {
            $('coverGlow').style.backgroundImage = img ? `url(${img})` : 'none';
            $('bgCover').style.backgroundImage = img ? `url(${img})` : 'none';
        } else {
            $('coverGlow').style.backgroundImage = 'none';
            $('bgCover').style.backgroundImage = 'none';
        }

        // Highlight in queue
        $$('.row').forEach(r => r.classList.toggle('now', r.dataset.id == t?.id));
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }

    next() {
        const { queue, track, repeat, shuffle } = this.store.state;
        if (!queue.length) return;

        const idx = queue.findIndex(t => t.id === track?.id);
        if (repeat === 'one') return this.play(track);

        let next;
        if (shuffle) {
            next = Math.floor(Math.random() * queue.length);
        } else {
            next = idx + 1;
            if (next >= queue.length) next = repeat === 'all' ? 0 : -1;
        }

        if (next >= 0) this.play(queue[next]);
    }

    prev() {
        const { queue, track } = this.store.state;
        if (!queue.length) return;
        if (this.audio.time > 3) return this.audio.seek(0);

        const idx = queue.findIndex(t => t.id === track?.id);
        this.play(queue[idx > 0 ? idx - 1 : queue.length - 1]);
    }

    shuffle() {
        const s = !this.store.state.shuffle;
        this.store.set({ shuffle: s });
        $('shuffleBtn').classList.toggle('active', s);
    }

    repeat() {
        const modes = ['none', 'all', 'one'];
        const cur = this.store.state.repeat;
        const next = modes[(modes.indexOf(cur) + 1) % 3];
        this.store.set({ repeat: next });
        $('repeatBtn').classList.toggle('active', next !== 'none');
    }

    renderQueue() {
        const { queue } = this.store.state;
        $('queueList').innerHTML = queue.length ? queue.map(t => this.rowHTML(t)).join('') : '<div class="empty"><p>Очередь пуста</p></div>';
    }

    async loadHistory() {
        const { history, token } = this.store.state;
        if (!history.length) return $('historyList').innerHTML = '<div class="empty"><p>История пуста</p></div>';
        if (!token) return this.toast('Нужен токен');

        this.skeleton($('historyList'));

        try {
            const tracks = await Promise.all(history.slice(0, 20).map(async id => {
                try { return (await this.api.req(`/tracks/${id}`)).result?.[0]; } catch { return null; }
            }));
            $('historyList').innerHTML = tracks.filter(Boolean).map(t => this.rowHTML(t)).join('');
        } catch { }
    }

    async loadWave() {
        if (!this.store.state.token) return this.toast('Нужен токен');
        this.skeleton($('waveList'));

        try {
            const tracks = await this.api.wave();
            $('waveList').innerHTML = tracks.length ? tracks.map(t => this.rowHTML(t)).join('') : '<div class="empty"><p>Нет рекомендаций</p></div>';
        } catch { this.toast('Ошибка'); }
    }

    async like() {
        const t = this.store.state.track;
        if (!t || t.isLocal) return;
        try { await this.api.like(t.id); $('likeBtn').classList.add('active'); this.toast('❤️'); } catch { }
    }

    async lyrics() {
        const t = this.store.state.track;
        if (!t || t.isLocal) return;

        $('lyricsText').innerHTML = '<div class="empty"><p>Загрузка...</p></div>';
        $('lyricsModal').classList.add('show');

        try {
            const text = await this.api.lyrics(t.id);
            $('lyricsText').innerHTML = text || '<div class="empty"><p>Текст не найден</p></div>';
        } catch { $('lyricsText').innerHTML = '<div class="empty"><p>Ошибка</p></div>'; }
    }

    async showArtist(id) {
        if (!id) return;

        $('artistCard').innerHTML = '<div class="empty"><p>Загрузка...</p></div>';
        $('artistModal').classList.add('show');

        try {
            const [artist, bio] = await Promise.all([this.api.artist(id), this.api.artistBio(id)]);
            const img = this.api.cover(artist.artist?.cover?.uri, '400x400');
            $('artistCard').innerHTML = `
                ${img ? `<img src="${img}">` : ''}
                <h4>${artist.artist?.name || 'Артист'}</h4>
                <p>${bio || 'Биография не найдена'}</p>
            `;
        } catch { $('artistCard').innerHTML = '<div class="empty"><p>Ошибка</p></div>'; }
    }

    saveToken() {
        let v = $('tokenInput').value.trim();
        // Clean token - remove any extra characters, spaces, or URL parts
        if (v.includes('access_token=')) {
            // Extract from URL format
            const match = v.match(/access_token=([^&]+)/);
            if (match) v = match[1];
        }
        v = v.replace(/[\s\n\r]/g, ''); // Remove whitespace

        if (v && !v.includes('•') && v.length > 10) {
            this.store.set({ token: v });
            this.store.put('token', v);
            $('tokenInput').value = '••••••••';
            this.updateAccountStatus();
            this.toast(t('saved'));
            console.log('[Token] Saved token, length:', v.length);
        } else if (v && v.length <= 10) {
            this.toast(currentLang === 'en' ? 'Token too short' : 'Токен слишком короткий');
        }
    }

    saveLfm() {
        const key = $('lfmKey').value;
        const secret = $('lfmSecret').value;
        const current = this.store.state.lastfm;

        const lastfm = {
            key: key,
            secret: secret.includes('•') ? current.secret : secret
        };

        this.store.set({ lastfm });
        this.store.put('lastfm', lastfm);
        if (secret && !secret.includes('•')) $('lfmSecret').value = '••••••••';
        this.toast('Сохранено');
    }

    saveOpt(k, v) {
        const opts = { ...this.store.state.opts, [k]: v };
        this.store.set({ opts });
        this.store.put('opts', opts);
    }

    // Import playlist by URL
    async importPlaylist() {
        const url = $('playlistUrl').value.trim();
        if (!url) return this.toast('Введите ссылку');
        if (!this.store.state.token) return this.toast('Нужен токен');

        const parsed = this.api.parsePlaylistUrl(url);
        if (!parsed) return this.toast('Неверный формат ссылки');

        this.skeleton($('myPlaylists'));

        try {
            const { playlist, tracks } = await this.api.getPlaylistTracks(parsed.uid, parsed.kind);

            if (!tracks.length) {
                $('myPlaylists').innerHTML = '<div class="empty"><p>Плейлист пуст</p></div>';
                return;
            }

            // Add header with playlist info
            const header = `
                <div class="playlist-header" style="margin-bottom: 16px; padding: 16px; background: var(--glass); border-radius: var(--r-lg);">
                    <h4 style="font-size: 1.1rem; font-weight: 700;">${playlist.title || 'Плейлист'}</h4>
                    <p style="color: var(--w50); font-size: 0.85rem; margin-top: 4px;">${tracks.length} треков</p>
                </div>
            `;

            $('myPlaylists').innerHTML = header + tracks.map(t => this.rowHTML(t)).join('');
            $('playlistUrl').value = '';
            this.toast('Загружено');
        } catch (e) {
            this.toast(e.message || 'Ошибка загрузки');
            $('myPlaylists').innerHTML = '<div class="empty"><p>Ошибка загрузки плейлиста</p></div>';
        }
    }

    // Load likes
    async loadLikes() {
        if (!this.store.state.token) return this.toast('Нужен токен');

        this.skeleton($('likesList'));

        try {
            const tracks = await this.api.getLikes();

            if (!tracks.length) {
                $('likesList').innerHTML = '<div class="empty"><p>Нет избранных треков</p></div>';
                return;
            }

            $('likesList').innerHTML = tracks.map(t => this.rowHTML(t)).join('');
            this.toast(`Загружено ${tracks.length} треков`);
        } catch (e) {
            this.toast(e.message || 'Ошибка');
            $('likesList').innerHTML = '<div class="empty"><p>Ошибка загрузки</p></div>';
        }
    }

    toast(msg) {
        $('toast').textContent = msg;
        $('toast').classList.add('show');
        setTimeout(() => $('toast').classList.remove('show'), 2500);
    }
}

document.addEventListener('DOMContentLoaded', () => new App());
