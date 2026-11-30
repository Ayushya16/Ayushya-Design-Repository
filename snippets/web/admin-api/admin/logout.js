import { json, clearCookie, sameOrigin } from '../_lib.js';

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'Forbidden' }, 403);
  return json({ ok: true }, 200, { 'Set-Cookie': clearCookie() });
}
