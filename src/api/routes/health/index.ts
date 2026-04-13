import { Hono } from 'hono';
import { client } from '../../../bot/client';

const healthRouter = new Hono();

/**
 * GET /api/health
 * Health check endpoint
 */
healthRouter.get('/', (c) => {
  return c.json({
    status: 'ok',
    discord: client.isReady() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

export default healthRouter;
