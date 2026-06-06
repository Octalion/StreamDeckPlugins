// action-with-proxy.js - Main logic with proxy support

const STEAM_API_KEY = ''; // User will need to set this
const STEAM_USER_ID = ''; // User will need to set this
const REFRESH_INTERVAL = 5000; // Refresh every 5 seconds
const MAX_GAMES = 12; // 4x3 grid

// Proxy configuration - set to empty string to use direct API calls
const PROXY_URL = 'http://localhost:3000'; // Optional local proxy
const USE_PROXY = false; // Set to true if using local proxy

let gamesCache = [];
let refreshTimer = null;

// Initialize the action
document.addEventListener('DOMContentLoaded', function () {
    // Load settings from Stream Deck
    if (typeof connectElgatoStreamDeckSocket === 'function') {
        connectElgatoStreamDeckSocket(
            document.location.search.match(/port=([0-9]*)/)[1],
            document.location.search.match(/uuid=([A-Za-z0-9-]*)/)[1],
            'registerPropertyInspector',
            document.location.search.match(/info=([^&]*)/)[1]
        );
    }

    // Load saved settings from localStorage
    loadSavedSettings();

    // Start updating the mosaic
    updateMosaic();
    refreshTimer = setInterval(updateMosaic, REFRESH_INTERVAL);
});

function loadSavedSettings() {
    const savedSettings = localStorage.getItem('steamMosaicSettings');
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            STEAM_API_KEY = settings.steamApiKey || '';
            STEAM_USER_ID = settings.steamUserId || '';
        } catch (e) {
            console.error('Error loading settings:', e);
        }
    }
}

async function updateMosaic() {
    try {
        const statusElement = document.getElementById('status-text');
        
        // Fetch user's game library
        const games = await fetchSteamGames();
        
        if (games && games.length > 0) {
            gamesCache = games.slice(0, MAX_GAMES);
            displayMosaic(gamesCache);
            statusElement.textContent = `Loaded ${gamesCache.length} games`;
            statusElement.className = 'status success';
        } else {
            statusElement.textContent = 'No games found';
            statusElement.className = 'status';
        }
    } catch (error) {
        console.error('Error updating mosaic:', error);
        const statusElement = document.getElementById('status-text');
        statusElement.textContent = `Error: ${error.message}`;
        statusElement.className = 'status error';
    }
}

async function fetchSteamGames() {
    if (!STEAM_API_KEY || !STEAM_USER_ID) {
        throw new Error('Steam API key or User ID not configured');
    }

    try {
        let url;
        
        if (USE_PROXY && PROXY_URL) {
            // Use local proxy
            url = `${PROXY_URL}/api/steam/IPlayerService/GetOwnedGames/v1/` +
                  `?key=${STEAM_API_KEY}&steamid=${STEAM_USER_ID}&include_appinfo=true`;
        } else {
            // Use direct API (may have CORS issues)
            url = `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/` +
                  `?key=${STEAM_API_KEY}&steamid=${STEAM_USER_ID}&include_appinfo=true`;
        }
        
        const gamesResponse = await fetch(url);
        
        if (!gamesResponse.ok) {
            throw new Error(`Failed to fetch Steam games (${gamesResponse.status})`);
        }

        const gamesData = await gamesResponse.json();
        
        if (!gamesData.response || !gamesData.response.games) {
            return [];
        }

        // Filter and map games with their cover images
        const games = gamesData.response.games.map(game => ({
            appid: game.appid,
            name: game.name,
            playtime: game.playtime_forever,
            coverUrl: getCoverImageUrl(game.appid)
        }));

        // Sort by playtime descending to show most-played games
        return games.sort((a, b) => b.playtime - a.playtime);
    } catch (error) {
        console.error('Error fetching Steam games:', error);
        throw error;
    }
}

function getCoverImageUrl(appId) {
    if (USE_PROXY && PROXY_URL) {
        // Use proxy for images
        return `${PROXY_URL}/cdn/steam/${appId}/logo.png`;
    } else {
        // Use direct Steam CDN
        return `https://steamcdn-a.akamaihd.net/steam/apps/${appId}/logo.png`;
    }
}

function displayMosaic(games) {
    // Clear all covers
    for (let i = 0; i < MAX_GAMES; i++) {
        const element = document.getElementById(`game-${i}`);
        element.className = 'game-cover empty';
        element.style.backgroundImage = '';
        element.innerHTML = '';
    }

    // Display games
    games.forEach((game, index) => {
        if (index < MAX_GAMES) {
            const element = document.getElementById(`game-${index}`);
            element.className = 'game-cover';
            element.style.backgroundImage = `url('${game.coverUrl}')`;
            element.title = `${game.name}\nPlaytime: ${formatPlaytime(game.playtime)}`;
            
            // Add title overlay
            const titleDiv = document.createElement('div');
            titleDiv.className = 'game-cover-title';
            titleDiv.textContent = game.name;
            element.appendChild(titleDiv);

            // Add click handler to open game in Steam
            element.addEventListener('click', () => {
                openSteamGame(game.appid);
            });
        }
    });
}

function formatPlaytime(minutes) {
    if (minutes === 0) return 'Never played';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
}

function openSteamGame(appId) {
    // Open game using Steam URL
    const steamUrl = `steam://run/${appId}`;
    window.location.href = steamUrl;
}

// Listen for changes in Stream Deck settings
function settingsUpdated(payload) {
    if (payload.steamApiKey) {
        STEAM_API_KEY = payload.steamApiKey;
    }
    if (payload.steamUserId) {
        STEAM_USER_ID = payload.steamUserId;
    }
    updateMosaic();
}

// Cleanup on unload
window.addEventListener('beforeunload', function () {
    if (refreshTimer) {
        clearInterval(refreshTimer);
    }
});
