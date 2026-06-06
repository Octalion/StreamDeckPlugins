// src/action.ts - Main plugin logic

import { SteamGame, PluginSettings } from './types/index.js';
import { streamDeckAPI } from './utils/streamDeckAPI.js';
import { steamAPI } from './utils/steamAPI.js';

class SteamGameMosaicPlugin {
    private readonly MAX_GAMES = 12;
    private readonly REFRESH_INTERVAL = 5000;
    private readonly USE_PROXY = false;
    
    private gamesCache: SteamGame[] = [];
    private refreshTimer: number | null = null;
    private settings: PluginSettings = {
        steamApiKey: '',
        steamUserId: '',
        refreshInterval: 5
    };

    /**
     * Initialize the plugin
     */
    init(): void {
        // Connect to Stream Deck
        const port = this.extractQueryParam('port');
        const uuid = this.extractQueryParam('uuid');
        const info = this.extractQueryParam('info');

        if (port && uuid && info) {
            streamDeckAPI.connect(port, uuid, 'registerPropertyInspector', info);
        }

        // Load settings from localStorage
        this.loadSettings();

        // Initialize UI
        this.initializeUI();

        // Start updating
        this.updateMosaic();
        this.refreshTimer = window.setInterval(() => this.updateMosaic(), this.REFRESH_INTERVAL);

        // Listen for unload
        window.addEventListener('beforeunload', () => this.cleanup());
    }

    /**
     * Initialize UI elements
     */
    private initializeUI(): void {
        // UI is already in HTML, just ready for updates
        const statusElement = document.getElementById('status-text');
        if (statusElement) {
            statusElement.textContent = 'Loading...';
        }
    }

    /**
     * Update the mosaic display
     */
    private async updateMosaic(): Promise<void> {
        try {
            const statusElement = document.getElementById('status-text');
            
            if (!this.settings.steamApiKey || !this.settings.steamUserId) {
                if (statusElement) {
                    statusElement.textContent = 'Configuration required';
                    statusElement.className = 'status';
                }
                return;
            }

            const games = await steamAPI.fetchGames(
                this.settings.steamApiKey,
                this.settings.steamUserId
            );

            if (games && games.length > 0) {
                this.gamesCache = games.slice(0, this.MAX_GAMES);
                this.displayMosaic(this.gamesCache);
                
                if (statusElement) {
                    statusElement.textContent = `Loaded ${this.gamesCache.length} games`;
                    statusElement.className = 'status success';
                }
            } else {
                if (statusElement) {
                    statusElement.textContent = 'No games found';
                    statusElement.className = 'status';
                }
            }
        } catch (error) {
            console.error('Error updating mosaic:', error);
            const statusElement = document.getElementById('status-text');
            if (statusElement) {
                statusElement.textContent = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
                statusElement.className = 'status error';
            }
        }
    }

    /**
     * Display games in mosaic grid
     */
    private displayMosaic(games: SteamGame[]): void {
        // Clear all covers
        for (let i = 0; i < this.MAX_GAMES; i++) {
            const element = document.getElementById(`game-${i}`);
            if (element) {
                element.className = 'game-cover empty';
                element.style.backgroundImage = '';
                element.innerHTML = '';
            }
        }

        // Display games
        games.forEach((game, index) => {
            if (index < this.MAX_GAMES) {
                const element = document.getElementById(`game-${index}`);
                if (element) {
                    element.className = 'game-cover';
                    element.style.backgroundImage = `url('${game.coverUrl}')`;
                    element.title = `${game.name}\nPlaytime: ${steamAPI.formatPlaytime(game.playtime)}`;
                    
                    // Add title overlay
                    const titleDiv = document.createElement('div');
                    titleDiv.className = 'game-cover-title';
                    titleDiv.textContent = game.name;
                    element.appendChild(titleDiv);

                    // Add click handler
                    element.addEventListener('click', () => this.openSteamGame(game.appid));
                }
            }
        });
    }

    /**
     * Open game in Steam
     */
    private openSteamGame(appId: number): void {
        window.location.href = `steam://run/${appId}`;
    }

    /**
     * Load settings from localStorage
     */
    private loadSettings(): void {
        const savedSettings = localStorage.getItem('steamMosaicSettings');
        if (savedSettings) {
            try {
                const settings = JSON.parse(savedSettings) as PluginSettings;
                this.settings = { ...this.settings, ...settings };
            } catch (e) {
                console.error('Error loading settings:', e);
            }
        }
    }

    /**
     * Update settings (called from property inspector)
     */
    updateSettings(payload: Partial<PluginSettings>): void {
        this.settings = { ...this.settings, ...payload };
        localStorage.setItem('steamMosaicSettings', JSON.stringify(this.settings));
        this.updateMosaic();
    }

    /**
     * Cleanup on unload
     */
    private cleanup(): void {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
        }
    }

    /**
     * Extract query parameter from URL
     */
    private extractQueryParam(param: string): string | null {
        const regex = new RegExp(`${param}=([^&]*)`);
        const match = window.location.search.match(regex);
        return match ? decodeURIComponent(match[1]) : null;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const plugin = new SteamGameMosaicPlugin();
    plugin.init();

    // Make available globally for property inspector communication
    (window as any).steamMosaicPlugin = plugin;
});

export { SteamGameMosaicPlugin };
