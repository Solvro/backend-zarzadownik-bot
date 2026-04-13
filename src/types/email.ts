export interface EmailPayload {
  subject: string;
  body: string;
  from: string;
  date: string;
}

export interface WebhookResponse {
  success: boolean;
  codeFound: boolean;
  code: string | null;
}
