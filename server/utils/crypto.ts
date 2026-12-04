import crypto from 'node:crypto';

export function generateShortId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}
