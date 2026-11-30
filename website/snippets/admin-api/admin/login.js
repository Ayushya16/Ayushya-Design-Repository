import { json, verifyPassword, sessionCookie, sameOrigin, ipOf, lockedOut, recordFailure, clearFailures, pause } from '../_lib.js';

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'Forbidden' }, 403);
  const ip = ipOf(request);
  if (lockedOut(ip)) return json({ error: 'Too many attempts. Try again in 15 minutes.' }, 429);
  let password = '';
  try { ({ password } = await request.json()); } catch { /* empty body */ }
  if (await verifyPassword(password)) {
    clearFailures(ip);
    return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie() });
  }
  recordFailure(ip);
  await pause(900);
  return json({ error: 'Wrong password' }, 401);
}
