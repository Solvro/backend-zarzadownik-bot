export interface BitwardenInfo {
  code: string;
  ip: string;
  deviceType: string;
  account: string;
}

export function extractBitwardenCode(body: string): BitwardenInfo | null {
  const codeMatch = body.match(/verification code[:\s]+(\d{6})/i);
  const ipMatch = body.match(/IP[:\s]+([\d.]+)/i);
  const deviceMatch = body.match(/DeviceType[:\s]+([^\n]+)/i);
  const accountMatch = body.match(/Account[:\s]+([^\n]+)/i);

  if (!codeMatch) {
    return null;
  }

  return {
    code: codeMatch[1],
    ip: ipMatch?.[1] || 'Unknown',
    deviceType: deviceMatch?.[1]?.trim() || 'Unknown',
    account: accountMatch?.[1]?.trim() || 'Unknown',
  };
}
