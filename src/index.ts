import 'dotenv/config';
import { serve } from '@hono/node-server';
import { loadEnv } from './config/env';
import { initializeBot } from './bot/client';
import app from './api/server';

// Import event handlers
import './bot/events';

/**
 * Application entry point
 */
async function start() {
  try {
    console.log('🚀 Starting Discord Mail Bot...\n');

    // Load and validate environment
    const env = loadEnv();

    // Initialize Discord bot
    await initializeBot();

    // Start HTTP server
    const port = parseInt(env.PORT, 10);

    serve(
      {
        fetch: app.fetch,
        port,
      },
      (info) => {
        console.log(`📡 HTTP server running on http://localhost:${info.port}`);
      },
    );
  } catch (error) {
    console.error('❌ Failed to start application:', error);
    process.exit(1);
  }
}

// Handle shutdown gracefully
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});

// Start the application
start();
