// server.js - CORS Proxy for Steam API

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Middleware
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

// Proxy endpoint for Steam API
app.get('/api/steam/*', async (req, res) => {
    try {
        const path = req.params[0];
        const queryString = Object.keys(req.query)
            .map(key => `${key}=${encodeURIComponent(req.query[key])}`)
            .join('&');
        
        const steamUrl = `https://api.steampowered.com/${path}?${queryString}`;
        
        console.log(`Proxying request to: ${steamUrl}`);
        
        const response = await axios.get(steamUrl, {
            timeout: 10000,
            headers: {
                'User-Agent': 'SteamDeckPlugin/1.0'
            }
        });
        
        res.json(response.data);
    } catch (error) {
        console.error('Proxy error:', error.message);
        res.status(error.response?.status || 500).json({
            error: error.message,
            details: error.response?.data || null
        });
    }
});

// Proxy endpoint for Steam CDN (images)
app.get('/cdn/steam/*', async (req, res) => {
    try {
        const path = req.params[0];
        const cdnUrl = `https://steamcdn-a.akamaihd.net/steam/apps/${path}`;
        
        console.log(`Proxying CDN request to: ${cdnUrl}`);
        
        const response = await axios.get(cdnUrl, {
            timeout: 10000,
            responseType: 'arraybuffer',
            headers: {
                'User-Agent': 'SteamDeckPlugin/1.0'
            }
        });
        
        // Set appropriate content type
        const contentType = response.headers['content-type'] || 'image/png';
        res.set('Content-Type', contentType);
        res.set('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
        res.send(response.data);
    } catch (error) {
        console.error('CDN proxy error:', error.message);
        res.status(error.response?.status || 500).json({
            error: error.message
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.path
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Steam API Proxy server running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`Steam API: http://localhost:${PORT}/api/steam/IPlayerService/GetOwnedGames/v1/`);
    console.log(`Steam CDN: http://localhost:${PORT}/cdn/steam/[appid]/logo.png`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    process.exit(0);
});
