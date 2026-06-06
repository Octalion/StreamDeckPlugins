// common.js - Common utilities for Stream Deck plugin

// Stream Deck API
let websocket = null;
let uuid = null;
let actionId = null;
let inRegisteringPhase = true;

// Initialize connection with Stream Deck
function connectElgatoStreamDeckSocket(inPort, inPropertyInspectorUUID, inRegisterEvent, inInfo) {
    uuid = inPropertyInspectorUUID;
    actionId = JSON.parse(inInfo).action;
    
    websocket = new WebSocket('ws://localhost:' + inPort);

    websocket.onopen = function () {
        const json = {
            event: inRegisterEvent,
            uuid: uuid
        };
        websocket.send(JSON.stringify(json));
    };

    websocket.onmessage = function (event) {
        const data = JSON.parse(event.data);
        handleStreamDeckMessage(data);
    };

    websocket.onclose = function () {
        console.log('WebSocket closed');
    };

    websocket.onerror = function (error) {
        console.error('WebSocket error:', error);
    };
}

function handleStreamDeckMessage(data) {
    // Handle messages from Stream Deck
    if (data.event) {
        switch (data.event) {
            case 'willAppear':
                console.log('Action will appear');
                break;
            case 'willDisappear':
                console.log('Action will disappear');
                break;
            case 'keyDown':
                console.log('Key pressed');
                break;
            case 'keyUp':
                console.log('Key released');
                break;
        }
    }
}

// Send payload to Stream Deck
function sendPayloadToStreamDeck(payload) {
    if (websocket && websocket.readyState === WebSocket.OPEN) {
        const json = {
            event: 'setSettings',
            context: uuid,
            payload: payload
        };
        websocket.send(JSON.stringify(json));
    }
}
