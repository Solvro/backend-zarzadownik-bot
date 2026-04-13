import { Client, GatewayIntentBits } from 'discord.js';
import { loadEnv } from '../config/env';

export const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

/**
 * Initialize Discord bot
 */
export async function initializeBot(): Promise<void> {
  const env = loadEnv();

  await client.login(env.DISCORD_TOKEN);
}

export default client;
