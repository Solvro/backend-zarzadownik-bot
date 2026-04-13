import { z } from 'zod';

const envSchema = z.object({
  DISCORD_TOKEN: z.string().min(1, 'DISCORD_TOKEN is required'),
  DISCORD_CHANNEL_UDEMY: z.string().min(1, 'DISCORD_CHANNEL_UDEMY is required'),
  DISCORD_CHANNEL_BITWARDEN: z
    .string()
    .min(1, 'DISCORD_CHANNEL_BITWARDEN is required'),
  PORT: z.string().default('3000'),
  API_SECRET: z.string().optional(),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
});

export type Env = z.infer<typeof envSchema>;

let env: Env;

export function loadEnv(): Env {
  if (env) return env;

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error('❌ Invalid environment variables:');
    console.error(result.error.flatten().fieldErrors);
    process.exit(1);
  }

  env = result.data;
  return env;
}

export { env };
