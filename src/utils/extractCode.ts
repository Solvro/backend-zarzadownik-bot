export function extractUdemyCode(body: string): string | null {
  const patterns = [
    /\b\d{6}\b/,
    /kod[:\s]+(\d{6})/i,
    /code[:\s]+(\d{6})/i,
  ];

  for (const pattern of patterns) {
    const match = body.match(pattern);
    if (match) {
      return match[1] || match[0];
    }
  }

  return null;
}
