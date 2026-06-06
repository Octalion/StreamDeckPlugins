// src/utils/steamAPI.ts - Steam API utilities

import { SteamGame, SteamApiResponse, PluginSettings } from '../types/index.js';

export class SteamAPI {
    private useProxy: boolean = false;
    private proxyUrl: string = 'http://localhost:3000';

    constructor(useProxy: boolean = false, proxyUrl: string = 'http://localhost:3000') {
        this.useProxy = useProxy;
        this.proxyUrl = proxyUrl;
    }

    /**
     * Fetch user's Steam games
     */
    async fetchGames(apiKey: string, userId: string): Promise<SteamGame[]> {
        if (!apiKey || !userId) {
            throw new Error('Steam API key or User ID not configured');
        }

        try {
            const url = this.buildApiUrl(apiKey, userId);
            console.log('Fetching games from:', url.replace(apiKey, '***'));

            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Failed to fetch Steam games (${response.status})`);
            }

            const data: SteamApiResponse = await response.json();
            
            if (!data.response?.games) {
                return [];
            }

            // Map and sort games
            const games: SteamGame[] = data.response.games.map(game => ({
                appid: game.appid,
                name: game.name,
                playtime: game.playtime_forever,
                coverUrl: this.getCoverImageUrl(game.appid)
            }));

            return games.sort((a, b) => b.playtime - a.playtime);
        } catch (error) {
            console.error('Error fetching Steam games:', error);
            throw error;
        }
    }

    /**
     * Build Steam API URL
     */
    private buildApiUrl(apiKey: string, userId: string): string {
        const params = new URLSearchParams({
            key: apiKey,
            steamid: userId,
            include_appinfo: 'true'
        });

        if (this.useProxy) {
            return `${this.proxyUrl}/api/steam/IPlayerService/GetOwnedGames/v1/?${params}`;
        } else {
            return `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?${params}`;
        }
    }

    /**
     * Get cover image URL
     */
    getCoverImageUrl(appId: number): string {
        if (this.useProxy) {
            return `${this.proxyUrl}/cdn/steam/${appId}/logo.png`;
        } else {
            return `https://steamcdn-a.akamaihd.net/steam/apps/${appId}/logo.png`;
        }
    }

    /**
     * Format playtime in human-readable format
     */
    formatPlaytime(minutes: number): string {
        if (minutes === 0) return 'Never played';
        if (minutes < 60) return `${minutes}m`;
        
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}m`;
    }

    /**
     * Test connection to Steam API
     */
    async testConnection(apiKey: string, userId: string): Promise<boolean> {
        try {
            const games = await this.fetchGames(apiKey, userId);
            return games.length > 0;
        } catch (error) {
            console.error('Connection test failed:', error);
            return false;
        }
    }
}

export const steamAPI = new SteamAPI();
