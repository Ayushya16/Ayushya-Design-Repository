// Public, read-only: the text edits for a page. The site applies them as plain text.
import { PAGES, readContent } from './_lib.js';

export async function GET(request) {
  const page = new URL(request.url).searchParams.get('page');
  if (!PAGES.includes(page)) return new Response('Not found', { status: 404 });
  const { items } = await readContent(page);
  return new Response(JSON.stringify({ items }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=2, stale-while-revalidate=5',
    },
  });
}
