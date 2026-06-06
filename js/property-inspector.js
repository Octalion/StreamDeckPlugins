// property-inspector.js - Property Inspector logic

let settingsData = {};

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    if (typeof connectElgatoStreamDeckSocket === 'function') {
        connectElgatoStreamDeckSocket(
            document.location.search.match(/port=([0-9]*)/)[1],
            document.location.search.match(/uuid=([A-Za-z0-9-]*)/)[1],
            'registerPropertyInspector',
            document.location.search.match(/info=([^&]*)/)[1]
        );
    }

    // Load saved settings
    loadSettings();

    // Add event listeners
    document.getElementById('steamApiKey').addEventListener('change', saveSettings);
    document.getElementById('steamUserId').addEventListener('change', saveSettings);
    document.getElementById('refreshInterval').addEventListener('change', saveSettings);
    document.getElementById('testConnection').addEventListener('click', testConnection);
});

function loadSettings() {
    // Load settings from Stream Deck
    const savedSettings = localStorage.getItem('steamMosaicSettings');
    
    if (savedSettings) {
        try {
            settingsData = JSON.parse(savedSettings);
            document.getElementById('steamApiKey').value = settingsData.steamApiKey || '';
            document.getElementById('steamUserId').value = settingsData.steamUserId || '';
            document.getElementById('refreshInterval').value = settingsData.refreshInterval || 5;
        } catch (e) {
            console.error('Error loading settings:', e);
        }
    }
}

function saveSettings() {
    settingsData = {
        steamApiKey: document.getElementById('steamApiKey').value,
        steamUserId: document.getElementById('steamUserId').value,
        refreshInterval: parseInt(document.getElementById('refreshInterval').value) || 5
    };

    localStorage.setItem('steamMosaicSettings', JSON.stringify(settingsData));
    
    // Send to Stream Deck
    if (typeof sendPayloadToStreamDeck === 'function') {
        sendPayloadToStreamDeck(settingsData);
    }

    showStatusMessage('Settings saved', 'success');
}

async function testConnection() {
    const apiKey = document.getElementById('steamApiKey').value;
    const userId = document.getElementById('steamUserId').value;

    if (!apiKey || !userId) {
        showStatusMessage('Please enter both API key and User ID', 'error');
        return;
    }

    try {
        const response = await fetch(
            `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/` +
            `?key=${apiKey}&steamid=${userId}&include_appinfo=true`
        );

        if (!response.ok) {
            if (response.status === 403) {
                showStatusMessage('Invalid API key or User ID', 'error');
            } else {
                showStatusMessage(`Error: ${response.statusText}`, 'error');
            }
            return;
        }

        const data = await response.json();
        
        if (data.response && data.response.games) {
            const gameCount = data.response.games.length;
            showStatusMessage(`✓ Connected! Found ${gameCount} games`, 'success');
            saveSettings();
        } else {
            showStatusMessage('Invalid response from Steam API', 'error');
        }
    } catch (error) {
        showStatusMessage(`Connection error: ${error.message}`, 'error');
    }
}

function showStatusMessage(message, type) {
    const messageElement = document.getElementById('status-message');
    messageElement.textContent = message;
    messageElement.className = `status-message ${type}`;

    // Auto-hide after 5 seconds if success
    if (type === 'success') {
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}
