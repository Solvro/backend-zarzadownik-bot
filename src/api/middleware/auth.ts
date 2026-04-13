import type { Context, Next } from 'hono';
import { loadEnv } from '../../config/env';

/**
 * Optional API authentication middleware
 * Checks for API_SECRET in header or query param
 */
export async function authMiddleware(c: Context, next: Next) {
  const env = loadEnv();

  // Skip if no API_SECRET is configured
  if (!env.API_SECRET) {
    return next();
  }

  const headerSecret = c.req.header('x-api-secret');
  const querySecret = c.req.query('secret');
  const providedSecret = headerSecret || querySecret;

  if (providedSecret !== env.API_SECRET) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  return next();
}
