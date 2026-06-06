// src/types/index.ts - Type definitions

export interface StreamDeckMessage {
    event?: string;
    context?: string;
    payload?: unknown;
    settings?: Record<string, unknown>;
}

export interface SteamGame {
    appid: number;
    name: string;
    playtime: number;
    coverUrl: string;
}

export interface PluginSettings {
    steamApiKey: string;
    steamUserId: string;
    refreshInterval: number;
}

export interface SteamApiResponse {
    response?: {
        games: Array<{
            appid: number;
            name: string;
            playtime_forever: number;
        }>;
    };
}

export interface StreamDeckWebSocket extends WebSocket {
    onmessage: ((this: WebSocket, ev: MessageEvent) => unknown) | null;
    onerror: ((this: WebSocket, ev: Event) => unknown) | null;
    onclose: ((this: WebSocket, ev: CloseEvent) => unknown) | null;
}
