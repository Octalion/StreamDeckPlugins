// src/utils/streamDeckAPI.ts - Stream Deck API utilities

import { StreamDeckMessage, StreamDeckWebSocket } from '../types/index.js';

export class StreamDeckAPI {
    private websocket: StreamDeckWebSocket | null = null;
    private uuid: string | null = null;
    private actionId: string | null = null;

    /**
     * Connect to Stream Deck WebSocket
     */
    connect(
        port: string,
        propertyInspectorUUID: string,
        registerEvent: string,
        info: string
    ): void {
        this.uuid = propertyInspectorUUID;
        
        try {
            const parsedInfo = JSON.parse(info);
            this.actionId = parsedInfo.action;
        } catch (e) {
            console.error('Error parsing info:', e);
        }

        this.websocket = new WebSocket(`ws://localhost:${port}`) as StreamDeckWebSocket;

        this.websocket.onopen = () => this.handleOpen(registerEvent);
        this.websocket.onmessage = (event: MessageEvent) => this.handleMessage(event);
        this.websocket.onclose = () => this.handleClose();
        this.websocket.onerror = (error: Event) => this.handleError(error);
    }

    /**
     * Handle WebSocket open
     */
    private handleOpen(registerEvent: string): void {
        const json: StreamDeckMessage = {
            event: registerEvent,
            uuid: this.uuid
        };
        
        if (this.websocket) {
            this.websocket.send(JSON.stringify(json));
        }
    }

    /**
     * Handle WebSocket message
     */
    private handleMessage(event: MessageEvent): void {
        try {
            const data: StreamDeckMessage = JSON.parse(event.data);
            this.onMessage(data);
        } catch (e) {
            console.error('Error parsing message:', e);
        }
    }

    /**
     * Handle WebSocket close
     */
    private handleClose(): void {
        console.log('WebSocket closed');
    }

    /**
     * Handle WebSocket error
     */
    private handleError(error: Event): void {
        console.error('WebSocket error:', error);
    }

    /**
     * Override this method to handle messages
     */
    onMessage(data: StreamDeckMessage): void {
        // Override in subclass
    }

    /**
     * Send payload to Stream Deck
     */
    sendPayload(payload: Record<string, unknown>): void {
        if (this.websocket && this.websocket.readyState === WebSocket.OPEN && this.uuid) {
            const json: StreamDeckMessage = {
                event: 'setSettings',
                context: this.uuid,
                payload
            };
            this.websocket.send(JSON.stringify(json));
        }
    }

    /**
     * Check if connected
     */
    isConnected(): boolean {
        return this.websocket !== null && this.websocket.readyState === WebSocket.OPEN;
    }
}

export const streamDeckAPI = new StreamDeckAPI();
