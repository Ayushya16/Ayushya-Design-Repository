# Case Study: Optimaa Website
> Canonical build for [`../web/web-design.md`](../web/web-design.md). Live at [optimaa.vercel.app](https://optimaa.vercel.app), with the flash separator simulator at [/simulator](https://optimaa.vercel.app/simulator) and a password-protected editor at `/admin`.
> Stack: React 19, Vite 8, Tailwind v4, TypeScript, Vercel (Hobby) with Functions and a private Blob store.

---

## 1. What Was Asked, In Order

1. "Insanely improve the visual appeal" using Vercel's design guidelines, the web-design-guidelines skill, taste-skill and unslop.
2. Put the new version on the main links.
3. Add the pitch deck to the site; keep it in sync with Figma.
4. Animated logo in the hero, more animation overall.
5. Secure it, move it to a new free URL, redirect the old links.
6. An intro on every link: white page, logo animates, the "O" moves right, site loads in.
7. Sections 3 and 4 charts: make it obvious they are clickable with a constant animation.
8. An admin page to edit small text and publish straight to the live site.
9. Make sure mobile works just as well.

## 2. Page Structure

| # | Section | Exhibit |
|---|---|---|
| Hero (dark) | Animated logo lockup, left-aligned headline, two buttons | Live DWSIM window: Optimaa fills 7 values, solver shows "Converged", Confirm / Replay |
| Practice | How it works in practice | Before / with Optimaa cards |
| 01 | DWSIM process simulation (B2B) | Simulator mock + "Try the live simulator" link |
| 02 | Non-technical teams (B2B) | Cross-app sync |
| Precedent (unnumbered) | Already on iOS and Android, not our idea | Keyboard demo of what phones already do, how Optimaa would learn (auto-cycles 0h → 24h → 48h → 72h), banking self-blur |
| 03 | Older and disabled users (D2C) | Home screen by time of day (auto-cycles Family video call → Games → Devotional) |
| Principles (dark) | Count-up KPIs | |
| Roadmap | Decision gates on a line that draws in; tap opens a detail panel | |
| Footer | Deck viewer button | 7 dark slides, swipe on phones |

## 3. Unslop Pass: What Was Removed

- Italic serif emphasis words → second half of the heading at 50% opacity.
- Uppercase tracked labels → sentence case.
- Coloured glows and amber accent → one emerald accent, neutral shadows.
- Centred hero → left-aligned hero with a real product window.
- Unsourced numbers → removed or labelled illustrative.

## 4. Bugs Worth Remembering

| Bug | Cause | Fix |
|---|---|---|
| Mobile menu didn't appear | Fixed panel inside a header with `backdrop-filter` (new containing block) | Render the panel outside the header |
| Deck arrows covered slide text on phones | Overlay arrows | Arrows below the slide + swipe |
| "Sign out" visible before login | `.ghost { display: inline-flex }` beat the `hidden` attribute | `[hidden] { display: none !important }` |
| Admin edit not showing live | CDN cached `/api/content` | `s-maxage=2, stale-while-revalidate=5` |
| Simulator P&ID tiny, labels spilling | `<span>` inside SVG `<text>` | `<tspan>` |

## 5. Files to Steal

All in [`../../snippets/web/`](../../snippets/web/): `tokens-and-motion.css`, `intro.html`, `motion.tsx`, `vercel.json`, `mobile-audit.mjs`, `admin-api/`.
