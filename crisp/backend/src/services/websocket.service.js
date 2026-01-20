/**
 * WebSocket Service
 * Real-time communication for chat updates
 */

import { WebSocketServer } from 'ws';
import { verifyAccessToken } from '../config/jwt.js';
import { logger } from '../utils/logger.js';

let wss;
const clients = new Map(); // userId -> WebSocket connection

/**
 * Initialize WebSocket server
 */
export const initWebSocket = (port) => {
  wss = new WebSocketServer({ port });

  wss.on('connection', (ws, req) => {
    logger.info('WebSocket client connected');

    ws.on('message', async (message) => {
      try {
        const data = JSON.parse(message.toString());

        // Authenticate via token
        if (data.type === 'auth' && data.token) {
          try {
            const decoded = verifyAccessToken(data.token);
            ws.userId = decoded.id;
            clients.set(decoded.id, ws);
            
            ws.send(JSON.stringify({
              type: 'auth_success',
              message: 'Authenticated successfully',
            }));
            
            logger.info(`WebSocket client authenticated: \${decoded.id}`);
          } catch (error) {
            ws.send(JSON.stringify({
              type: 'auth_error',
              message: 'Authentication failed',
            }));
          }
        }

        // Handle ping
        if (data.type === 'ping') {
          ws.send(JSON.stringify({ type: 'pong' }));
        }
      } catch (error) {
        logger.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      if (ws.userId) {
        clients.delete(ws.userId);
        logger.info(`WebSocket client disconnected: \${ws.userId}`);
      }
    });

    ws.on('error', (error) => {
      logger.error('WebSocket error:', error);
    });
  });

  logger.info(`WebSocket server initialized on port \${port}`);
};

/**
 * Broadcast message to specific user
 */
export const broadcastMessage = (userId, message) => {
  const client = clients.get(userId);
  
  if (client && client.readyState === 1) { // OPEN state
    client.send(JSON.stringify(message));
  }
};

/**
 * Broadcast to all connected clients
 */
export const broadcastToAll = (message) => {
  for (const client of clients.values()) {
    if (client.readyState === 1) {
      client.send(JSON.stringify(message));
    }
  }
};

export default { initWebSocket, broadcastMessage, broadcastToAll };
