import { TextChannel, EmbedBuilder } from 'discord.js';
import { client } from '../bot/client';
import { loadEnv } from '../config/env';
import type { BitwardenInfo } from '../utils/extractBitwarden';

export async function sendUdemyCodeToDiscord(
  code: string,
  date: string,
): Promise<void> {
  const env = loadEnv();
  const channelId = env.DISCORD_CHANNEL_UDEMY;

  if (!channelId) {
    throw new Error('DISCORD_CHANNEL_UDEMY not configured');
  }

  const channel = await client.channels.fetch(channelId);

  if (!channel || !(channel instanceof TextChannel)) {
    throw new Error('Channel not found or is not a text channel');
  }

  const formattedDate = new Date(date).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const embed = new EmbedBuilder()
    .setTitle('Udemy - Nowy kod logowania')
    .setColor(0x175ddc)
    .addFields(
      { name: '🔑 Kod', value: `\`${code}\``, inline: false },
      { name: '📅 Data', value: formattedDate, inline: false },
    )
    .setTimestamp();

  await channel.send({ embeds: [embed] });
}

export async function sendBitwardenCodeToDiscord(
  info: BitwardenInfo,
  date: string,
): Promise<void> {
  const env = loadEnv();
  const channelId = env.DISCORD_CHANNEL_BITWARDEN;

  if (!channelId) {
    throw new Error('DISCORD_CHANNEL_BITWARDEN not configured');
  }

  const channel = await client.channels.fetch(channelId);

  if (!channel || !(channel instanceof TextChannel)) {
    throw new Error('Channel not found or is not a text channel');
  }

  const formattedDate = new Date(date).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const embed = new EmbedBuilder()
    .setTitle('Bitwarden - Kod weryfikacyjny')
    .setColor(0x175ddc)
    .addFields(
      { name: '🔑 Kod', value: `\`${info.code}\``, inline: false },
      { name: '📅 Data', value: formattedDate, inline: false },
      { name: '🌐 IP', value: info.ip, inline: true },
      { name: '💻 Device', value: info.deviceType, inline: true },
    )
    .setTimestamp();

  await channel.send({ embeds: [embed] });
}
