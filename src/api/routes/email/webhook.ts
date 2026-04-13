import { Hono } from 'hono';
import { z } from 'zod';
import { extractUdemyCode } from '../../../utils/extractCode';
import { extractBitwardenCode } from '../../../utils/extractBitwarden';
import {
  sendUdemyCodeToDiscord,
  sendBitwardenCodeToDiscord,
} from '../../../services/discord';
import type { EmailPayload, WebhookResponse } from '../../../types/email';

const emailRouter = new Hono();

const emailSchema = z.object({
  subject: z.string().optional().default(''),
  body: z.string(),
  from: z.string(),
  date: z.string(),
});

emailRouter.post('/webhook', async (c) => {
  try {
    const body = await c.req.json();
    const result = emailSchema.safeParse(body);

    if (!result.success) {
      return c.json(
        {
          error: 'Invalid request body',
          details: result.error.flatten().fieldErrors,
        },
        400,
      );
    }

    const payload: EmailPayload = result.data;
    const fromEmail = payload.from.toLowerCase();

    console.log(
      `Received email from: ${payload.from}, subject: ${payload.subject}, body: ${payload.body}`,
    );

    if (fromEmail.includes('udemy')) {
      const code = extractUdemyCode(payload.body);

      if (!code) {
        return c.json(
          {
            success: false,
            codeFound: false,
            code: null,
          },
          200,
        );
      }

      await sendUdemyCodeToDiscord(code, payload.date);

      return c.json(
        {
          success: true,
          codeFound: true,
          code,
        },
        200,
      );
    }

    if (fromEmail.includes('bitwarden')) {
      const info = extractBitwardenCode(payload.body);

      if (!info) {
        return c.json(
          {
            success: false,
            codeFound: false,
            code: null,
          },
          200,
        );
      }

      await sendBitwardenCodeToDiscord(info, payload.date);

      return c.json(
        {
          success: true,
          codeFound: true,
          code: info.code,
        },
        200,
      );
    }

    return c.json(
      {
        error: 'Unknown email sender',
        from: payload.from,
      },
      404,
    );
  } catch (error) {
    console.error('Error processing webhook:', error);

    return c.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      500,
    );
  }
});

export default emailRouter;
