# Websites: Hosting, Security and the Admin Editor
> How my static sites go live and stay locked down. Stack: Vite + React on Vercel (Hobby, free), Vercel Functions in `/api`, a private Vercel Blob store for edits.

---

## 1. Hosting

- **Vercel, one project for the whole product.** Extra pages (e.g. the simulator) live under the same project as plain HTML in `public/simulator/`, so one domain, one set of headers, one intro.
- Free URL: `<name>.vercel.app`. Free custom subdomains like `is-a.dev` forbid commercial use and AI-made PRs, so don't use them for a startup.
- Old GitHub Pages URLs become redirect pages (`index.html` + `404.html` with `<meta http-equiv="refresh">` and a canonical link) so printed and shared links keep working.
- Vite `base`: `process.env.VERCEL ? '/' : '/<repo>/'` if the repo still builds for Pages.
- Deploy: `npx vercel deploy --prod --yes`. Never commit `.env*` (add it to `.gitignore` before the first `vercel env pull`).

## 2. Security Headers (every route)

Copy [`../../snippets/web/vercel.json`](../../snippets/web/vercel.json). Per route group:

| Route | CSP highlights | Frame | Extra |
|---|---|---|---|
| Site `/((?!simulator\|admin\|api).*)` | `script-src 'self'`, fonts from Google only, `connect-src 'self'`, `form-action 'none'`, `object-src 'none'` | `SAMEORIGIN` | |
| Legacy inline-script pages `/simulator(.*)` | Same, plus `script-src 'unsafe-inline'` (only where the old page needs it) | `SAMEORIGIN` | |
| `/admin(.*)` | `frame-src 'self'` (probe iframe), `frame-ancestors 'none'` | `DENY` | `Cache-Control: no-store`, `X-Robots-Tag: noindex` |
| `/api/(.*)` | `default-src 'none'` | `DENY` | |
| `/assets/(.*)` | | | `max-age=31536000, immutable` |

All routes also get HSTS (2 years, preload), `nosniff`, `strict-origin-when-cross-origin`, a `Permissions-Policy` turning off camera / mic / geolocation / payment / USB, and COOP `same-origin`. `robots.txt` disallows `/admin` and `/api/`. Check them with `curl -sI`.

Never inline secrets in client code. A static site has no backend to reach unless you add one; when you do, it gets the rules below.

## 3. The Admin Text Editor Pattern

Lets the owner fix small bits of text on the live site from a phone, with no redeploy. Code: [`../../snippets/web/admin-api/`](../../snippets/web/admin-api/).

**How it works**
1. `public/content-overrides.js` (loaded with `defer` and a `data-page` name on every page) fetches `/api/content?page=<name>`, walks text nodes and replaces exact, whitespace-normalised matches. A `MutationObserver` re-applies after React renders; it disconnects while it writes. `?original=1` skips overrides.
2. `/admin` signs in, loads the page in a hidden iframe with `?original=1`, collects every visible text string, and shows each one as a textarea. Edited rows are highlighted, "Restore original" per row, Publish saves, and an unsaved-changes guard warns before leaving.
3. Edits are stored as JSON in a **private** Blob (`content/<page>.json`) and served with `s-maxage=2, stale-while-revalidate=5`, so they show up within seconds.

**Security rules (non-negotiable)**
- Password stored only as a scrypt hash in a sensitive env var (`ADMIN_PASSWORD_HASH`, format `scrypt$salt$hash`, N=16384 r=8 p=1). Never in git, never printed.
- Session: HMAC-signed cookie (`SESSION_SECRET`), `HttpOnly; Secure; SameSite=Strict`, 8 hours.
- Every write checks `Origin` matches the host (403 otherwise) and the session (401 otherwise).
- Lockout after 5 failed logins for 15 minutes, plus a ~900ms delay on each failure.
- Overrides are applied as **plain text only**, never HTML (it rewrites `nodeValue` of text nodes). Server caps: 600 items, keys ≤ 600 chars, values ≤ 3000 chars, allow-listed page names.
- Tell the owner if the chosen password is weak and offer to rotate it.

**Test it:** wrong password → 401; missing or foreign Origin → 403; no session → 401; an edit containing `<script>` shows as literal text; the edit appears on the live page and not on `?original=1`.
