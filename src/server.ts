// src/server.ts - CORS Proxy for Steam API

import express, { Request, Response } from 'express';
import axios, { AxiosError } from 'axios';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Middleware
app.use(express.json());

// Health check
app.get('/health', (_req: Request, res: Response): void => {
    res.json({ status: 'OK' });
});

// Proxy endpoint for Steam API
app.get('/api/steam/*', async (req: Request, res: Response): Promise<void> => {
    try {
        const path = (req.params as any)[0];
        const queryString = Object.keys(req.query)
            .map(key => `${key}=${encodeURIComponent(String(req.query[key]))}`)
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
        const axiosError = error as AxiosError;
        console.error('Proxy error:', axiosError.message);
        res.status(axiosError.response?.status || 500).json({
            error: axiosError.message,
            details: axiosError.response?.data || null
        });
    }
});

// Proxy endpoint for Steam CDN (images)
app.get('/cdn/steam/*', async (req: Request, res: Response): Promise<void> => {
    try {
        const path = (req.params as any)[0];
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
        const axiosError = error as AxiosError;
        console.error('CDN proxy error:', axiosError.message);
        res.status(axiosError.response?.status || 500).json({
            error: axiosError.message
        });
    }
});

// 404 handler
app.use((_req: Request, res: Response): void => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: _req.path
    });
});

// Error handler
app.use((err: Error, _req: Request, res: Response, _next: Function): void => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`Steam API Proxy server running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`Steam API: http://localhost:${PORT}/api/steam/IPlayerService/GetOwnedGames/v1/`);
    console.log(`Steam CDN: http://localhost:${PORT}/cdn/steam/[appid]/logo.png`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

export default app;
