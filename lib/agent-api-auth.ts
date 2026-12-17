import { timingSafeEqual } from 'node:crypto';

export function isAgentApiAuthorized(request: Request): boolean {
  const expectedSecret = process.env.AGENT_API_SECRET;
  const authorization = request.headers.get('authorization');
  const match = authorization && /^Bearer\s+(\S+)$/i.exec(authorization);

  if (!expectedSecret || !match) return false;

  const expected = Buffer.from(expectedSecret);
  const provided = Buffer.from(match[1]);

  return expected.length === provided.length && timingSafeEqual(expected, provided);
}