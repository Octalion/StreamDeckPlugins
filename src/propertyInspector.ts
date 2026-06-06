// src/propertyInspector.ts - Property Inspector logic

import { PluginSettings } from './types/index.js';
import { streamDeckAPI } from './utils/streamDeckAPI.js';
import { steamAPI } from './utils/steamAPI.js';

class SteamMosaicPropertyInspector {
    private settingsData: PluginSettings = {
        steamApiKey: '',
        steamUserId: '',
        refreshInterval: 5
    };

    /**
     * Initialize the property inspector
     */
    init(): void {
        // Connect to Stream Deck
        const port = this.extractQueryParam('port');
        const uuid = this.extractQueryParam('uuid');
        const info = this.extractQueryParam('info');

        if (port && uuid && info) {
            streamDeckAPI.connect(port, uuid, 'registerPropertyInspector', info);
        }

        // Load saved settings
        this.loadSettings();

        // Add event listeners
        this.setupEventListeners();
    }

    /**
     * Setup event listeners
     */
    private setupEventListeners(): void {
        const apiKeyInput = document.getElementById('steamApiKey') as HTMLInputElement;
        const userIdInput = document.getElementById('steamUserId') as HTMLInputElement;
        const refreshInput = document.getElementById('refreshInterval') as HTMLInputElement;
        const testButton = document.getElementById('testConnection') as HTMLButtonElement;

        if (apiKeyInput) {
            apiKeyInput.addEventListener('change', () => this.saveSettings());
        }
        if (userIdInput) {
            userIdInput.addEventListener('change', () => this.saveSettings());
        }
        if (refreshInput) {
            refreshInput.addEventListener('change', () => this.saveSettings());
        }
        if (testButton) {
            testButton.addEventListener('click', () => this.testConnection());
        }
    }

    /**
     * Load settings from localStorage
     */
    private loadSettings(): void {
        const savedSettings = localStorage.getItem('steamMosaicSettings');
        
        if (savedSettings) {
            try {
                this.settingsData = JSON.parse(savedSettings);
            } catch (e) {
                console.error('Error loading settings:', e);
            }
        }

        // Update UI
        const apiKeyInput = document.getElementById('steamApiKey') as HTMLInputElement;
        const userIdInput = document.getElementById('steamUserId') as HTMLInputElement;
        const refreshInput = document.getElementById('refreshInterval') as HTMLInputElement;

        if (apiKeyInput) apiKeyInput.value = this.settingsData.steamApiKey || '';
        if (userIdInput) userIdInput.value = this.settingsData.steamUserId || '';
        if (refreshInput) refreshInput.value = String(this.settingsData.refreshInterval || 5);
    }

    /**
     * Save settings
     */
    private saveSettings(): void {
        const apiKeyInput = document.getElementById('steamApiKey') as HTMLInputElement;
        const userIdInput = document.getElementById('steamUserId') as HTMLInputElement;
        const refreshInput = document.getElementById('refreshInterval') as HTMLInputElement;

        this.settingsData = {
            steamApiKey: apiKeyInput?.value || '',
            steamUserId: userIdInput?.value || '',
            refreshInterval: parseInt(refreshInput?.value || '5') || 5
        };

        localStorage.setItem('steamMosaicSettings', JSON.stringify(this.settingsData));
        
        // Send to Stream Deck
        streamDeckAPI.sendPayload(this.settingsData);

        this.showStatusMessage('Settings saved', 'success');
    }

    /**
     * Test connection to Steam API
     */
    private async testConnection(): Promise<void> {
        const apiKeyInput = document.getElementById('steamApiKey') as HTMLInputElement;
        const userIdInput = document.getElementById('steamUserId') as HTMLInputElement;

        const apiKey = apiKeyInput?.value || '';
        const userId = userIdInput?.value || '';

        if (!apiKey || !userId) {
            this.showStatusMessage('Please enter both API key and User ID', 'error');
            return;
        }

        try {
            const testButton = document.getElementById('testConnection') as HTMLButtonElement;
            if (testButton) testButton.disabled = true;

            const success = await steamAPI.testConnection(apiKey, userId);

            if (success) {
                this.showStatusMessage('✓ Connection successful!', 'success');
                this.saveSettings();
            } else {
                this.showStatusMessage('✗ Connection failed - check your credentials', 'error');
            }

            if (testButton) testButton.disabled = false;
        } catch (error) {
            this.showStatusMessage(
                `Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`,
                'error'
            );
            const testButton = document.getElementById('testConnection') as HTMLButtonElement;
            if (testButton) testButton.disabled = false;
        }
    }

    /**
     * Show status message
     */
    private showStatusMessage(message: string, type: 'success' | 'error'): void {
        const messageElement = document.getElementById('status-message') as HTMLDivElement;
        if (messageElement) {
            messageElement.textContent = message;
            messageElement.className = `status-message ${type}`;

            // Auto-hide after 5 seconds if success
            if (type === 'success') {
                setTimeout(() => {
                    messageElement.style.display = 'none';
                }, 5000);
            }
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
    const inspector = new SteamMosaicPropertyInspector();
    inspector.init();
});

export { SteamMosaicPropertyInspector };
