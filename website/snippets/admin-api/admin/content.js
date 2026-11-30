import { json, isAuthed, sameOrigin, PAGES, readContent, writeContent, cleanItems } from '../_lib.js';

export async function GET(request) {
  if (!isAuthed(request)) return json({ error: 'Sign in first' }, 401);
  const page = new URL(request.url).searchParams.get('page');
  if (!PAGES.includes(page)) return json({ error: 'Unknown page' }, 400);
  return json(await readContent(page));
}

export async function PUT(request) {
  if (!sameOrigin(request)) return json({ error: 'Forbidden' }, 403);
  if (!isAuthed(request)) return json({ error: 'Sign in first' }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
  if (!PAGES.includes(body?.page)) return json({ error: 'Unknown page' }, 400);
  const items = cleanItems(body.items);
  if (!items) return json({ error: 'Edits must be plain text, up to 3,000 characters each' }, 400);
  await writeContent(body.page, items);
  return json({ ok: true, count: Object.keys(items).length });
}
