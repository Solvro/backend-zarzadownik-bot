import { client } from '../client';

client.once('ready', () => {
  console.log(`✅ Discord bot logged in as ${client.user?.tag}`);
});
