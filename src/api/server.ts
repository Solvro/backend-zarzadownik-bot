import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { authMiddleware } from './middleware/auth';
import emailRouter from './routes/email/webhook';
import healthRouter from './routes/health';

const app = new Hono();

// Global middleware
app.use('*', logger());
app.use('*', cors());

// Public routes (no auth)
app.route('/health', healthRouter);

// Protected routes (with auth if API_SECRET is set)
app.use('/api/*', authMiddleware);
app.route('/api/email', emailRouter);

// Root endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Discord Mail Bot API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      webhook: '/api/email/webhook',
    },
  });
});

export default app;
