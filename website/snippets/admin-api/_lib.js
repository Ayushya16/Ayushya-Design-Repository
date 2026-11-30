// Shared helpers for the admin API. Files starting with "_" are not exposed as routes.
import { createHmac, scrypt as scryptCb, timingSafeEqual, randomBytes } from 'node:crypto';
import { promisify } from 'node:util';
import { get, put } from '@vercel/blob';

const scrypt = promisify(scryptCb);

export const PAGES = ['home', 'simulator'];
const COOKIE = 'oa_session';
const SESSION_HOURS = 8;

const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...NO_STORE, ...headers },
  });
}

/* ---------- Password ---------- */
// ADMIN_PASSWORD_HASH has the form scrypt$<salt hex>$<hash hex>
export async function verifyPassword(candidate) {
  const stored = process.env.ADMIN_PASSWORD_HASH || '';
  const [scheme, saltHex, hashHex] = stored.split('$');
  if (scheme !== 'scrypt' || !saltHex || !hashHex || typeof candidate !== 'string' || candidate.length > 200) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(candidate, Buffer.from(saltHex, 'hex'), expected.length, { N: 16384, r: 8, p: 1 });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/* ---------- Session cookie (HMAC-signed, HttpOnly, Secure, SameSite=Strict) ---------- */
function sign(value) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('SESSION_SECRET missing');
  return createHmac('sha256', secret).update(value).digest('base64url');
}

export function sessionCookie() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_HOURS * 3600e3, n: randomBytes(8).toString('hex') })).toString('base64url');
  return `${COOKIE}=${payload}.${sign(payload)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
}

export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export function isAuthed(request) {
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find(c => c.startsWith(`${COOKIE}=`));
  if (!raw) return false;
  const [payload, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!payload || !sig) return false;
  const good = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}

// Writes must come from this site (blocks cross-site form posts on top of SameSite=Strict).
export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  return !!origin && !!host && origin === `https://${host}`;
}

/* ---------- Brute-force protection (per instance, best effort) ---------- */
const attempts = new Map();
export function ipOf(request) {
  return (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
}
export function lockedOut(ip) {
  const a = attempts.get(ip);
  return !!a && a.until > Date.now();
}
export function recordFailure(ip) {
  const a = attempts.get(ip) || { count: 0, until: 0 };
  a.count += 1;
  if (a.count >= 5) { a.until = Date.now() + 15 * 60e3; a.count = 0; }
  attempts.set(ip, a);
}
export const clearFailures = ip => attempts.delete(ip);
export const pause = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Content storage (private Vercel Blob) ---------- */
const pathFor = page => `content/${page}.json`;

export async function readContent(page) {
  try {
    const res = await get(pathFor(page), { access: 'private', useCache: false });
    if (!res || res.statusCode !== 200) return { items: {} };
    const text = await new Response(res.stream).text();
    const data = JSON.parse(text);
    return { items: data.items && typeof data.items === 'object' ? data.items : {}, updatedAt: data.updatedAt };
  } catch {
    return { items: {} };
  }
}

export async function writeContent(page, items) {
  const body = JSON.stringify({ items, updatedAt: new Date().toISOString() });
  await put(pathFor(page), body, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
}

// Only plain strings, bounded sizes, no control characters. Values are applied as text, never HTML.
export function cleanItems(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const out = {};
  const entries = Object.entries(input);
  if (entries.length > 600) return null;
  for (const [k, v] of entries) {
    if (typeof k !== 'string' || typeof v !== 'string') return null;
    const key = k.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    const val = v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim();
    if (!key || key.length > 600 || val.length > 3000) return null;
    if (val && val !== key) out[key] = val;
  }
  return out;
}
