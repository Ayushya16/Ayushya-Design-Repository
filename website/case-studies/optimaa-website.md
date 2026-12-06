# Case Study: Optimaa Website
> Canonical build for [`../references/web-design.md`](../references/web-design.md). Live at [optimaa.vercel.app](https://optimaa.vercel.app), with the flash separator simulator at [/simulator](https://optimaa.vercel.app/simulator) and a password-protected editor at `/admin`.
> Stack: React 19, Vite 8, Tailwind v4, TypeScript, Lenis, GSAP ScrollTrigger, Three.js (lazy), Vercel (Hobby) with Functions and a private Blob store.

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
10. Run a security review on every Optimaa site.
11. Use React Bits, Watermelon UI and Kokonut UI to make the page better, "a combination of everything", plus a contact card with the email. See [`../references/components.md`](../references/components.md).
12. A big levitating, playable logo top right to fill the white space; particles disintegrate as the mouse moves.
13. The phone keyboard is not our idea: present it as a precedent on the site, the deck and the video.
14. Scroll-animate the main site with Three.js, GSAP ScrollTrigger and Lenis. See [`../references/motion.md`](../references/motion.md) §7.
15. Top-right button opens the simulator instead of the deck.

## 2. Page Structure

| # | Section | Exhibit |
|---|---|---|
| Navbar | Logo, section links, Contact, **Try the simulator** (top right) | Phone menu below 1024px: simulator first, deck under it |
| Hero (dark) | Animated logo lockup, left-aligned headline, rotating use-case line, magnet buttons, dot grid behind, **particle logo** top right (≥1280px) | Live DWSIM window: Optimaa fills 7 values, solver shows "Converged", **slide to confirm** / Replay. Tilts into place on scroll |
| Strip | Marquee of real routines | Follows scroll speed and direction |
| The idea (dark, pinned) | "From noise to a routine" | Three.js particles: noise → five rows → 3D logo, one caption per state |
| How it works | Watch → spot the repeat → set up, you confirm | Pins and steps on desktop scroll; tap and autoplay on phones |
| Practice | How it works in practice | Before / with Optimaa cards |
| 01 | DWSIM process simulation (B2B) | Simulator mock + "Try the live simulator" link |
| 02 | Non-technical teams (B2B) | Cross-app sync |
| Precedent (unnumbered) | "Your phone keyboard already does this. We did not invent it, we are taking it further" | Keyboard demo captioned as what iOS and Android already do (auto-cycles 0h → 72h), banking self-blur as the Optimaa behaviour |
| 03 | Older and disabled users (D2C) | Home screen by time of day (auto-cycles Family video call → Games → Devotional) |
| Principles (dark) | Count-up KPIs | |
| Roadmap | Decision gates on a line that draws in; tap opens a detail panel | |
| Contact | Contact card: email, Write an email, Copy address, three reasons to write | |
| Footer | Deck viewer, email | 7 dark slides, swipe on phones |
| Right edge | Section rail (≥1400px) | Includes an entry for every section |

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
| Sideways drags (slider, deck swipe) left the page on phones | Browser swipe-back | `overscroll-behavior-x: none` on `html` |
| Navbar squashed on tablets | Six links | Phone menu below 1024px |
| Phone-menu links did nothing | Lenis paused while the menu was open | `lenis.scrollTo(…, { force: true })` |
| "Contact" jump landed ~90px off | Extra offset on top of `scroll-padding-top` | Let Lenis use the CSS padding only |
| Section rail showed "Contact" mid-page | Unlisted sections had no owner | Map each section to the nearest listed entry above it |
| Vercel deploy "Not authorized" | Transient | Retry once after a minute |

## 5. Files to Steal

All in [`../snippets/`](../snippets/): `tokens-and-motion.css`, `intro.html`, `motion.tsx`, `bits.tsx`, `scroll.tsx`, `PatternScene.tsx`, `vercel.json`, `mobile-audit.mjs`, `admin-api/`.

## 6. Companion Pieces

- **Pitch deck:** [`../../decks/case-studies/optimaa-pitch-deck.md`](../../decks/case-studies/optimaa-pitch-deck.md). Exported to the site's deck viewer at 1440×810.
- **Explainer video:** [`../../decks/references/explainer-video.md`](../../decks/references/explainer-video.md). Same palette, font and logo animation as the site.

---

## 7. December 2026 Rounds

### Asks, in order

16. **The deck comes off the site** (it stays private); the **explainer video goes on it**, with a big play button in the centre.
17. **Policy as its own page** linked from a button at the top, not a section at the bottom. Both founders' emails in the contact section.
18. **"The site is too long."** Topics that don't need to be on the homepage move to **/explore**, opened from **floating interactive icons, one per topic**, each showing what it is. Kept on the homepage as before: older and disabled users, the life simulator, and the precedent section.
19. **Infrastructure only, design untouched:** security, lead capture (Supabase, email alert, a Google Sheet copy for both founders), Google Analytics, Google indexing. The one visible addition is a green **"Register your interest"** button at the top right of every page (short label "Register" on narrow screens).
20. **Blog:** three articles co-authored by both founders, real sourced stats, images, full SEO metadata, linked from the site and in the sitemap.
21. **"Too many buttons at the top."** Essentials stay; the rest go into a dropdown.
22. **Index every page** (Search Console, IndexNow for Bing and others) and check rankings per search engine.
23. **Admin control center:** every outside service behind the site and the simulator, with live status (Active / Not set up / Failing), what it does today, and deep links to its dashboards. Shown only after sign-in.
24. **"The admin page is bland. Keep it minimal, no scroll animation, but better and intuitive."** See below.
25. **GSAP, Lenis and React Bits pass** to make the site "look better and cooler". Kept: section heading reveals, hero headline entrance, a footer line that lights up on scroll, card glow, a shiny "Idea stage" label. **Rejected and removed: a scroll progress bar and click sparks.**

### Admin design that landed

- **Sidebar** with icons, a badge for new enquiries, "Open site" and "Sign out" at the bottom; becomes a top bar on narrow screens, icons only below ~700px.
- **Number cards** (Total, Today, This month) and a **pipeline card** with one box per status; clicking a box filters the table.
- **Table:** a colour per status, name and email in one column, long text cut to two lines, whole row clickable, "Clear filters" when filtered.
- **Details slide in from the right** (not a modal): Email / Call / Copy buttons, one-click status, notes as yellow cards, delete in a red box at the bottom, Esc to close.
- **Editor:** sticky page switcher and search, a green left edge on edited lines, Restore only on changed lines, a dark bottom bar "N unpublished changes" with Discard / Publish, `/` focuses search.
- **Charts on their own Insights page**, current tab kept in the URL hash.
- No animations, no inline styles (the strict CSP still holds).

### Lessons

- **When a page gets long, split by intent**: the homepage tells the story, /explore holds the deep dives behind playful icons.
- **Gimmicky cursor and scroll effects (progress bars, click sparks) read as cheap.** Motion should reveal content, not decorate the pointer.
- **Infrastructure work must not move a pixel** of the existing design unless asked.
- **Internal tools get calm design**: clear hierarchy, one accent, status colours, keyboard shortcuts, no motion.

## 8. Simulator Redesign (December 2026)

26. **"Use my design repo and improve the simulator."** The /simulator page was brought into the house style and made honest.

### What changed

- **Palette:** the feed / vapour / liquid pipes and chart lines were blue and orange (plus `#2563EB` on an instrument). Now feed is ink, vapour is grey, liquid is emerald, so the one accent still means "liquid / live / confirmed".
- **Type:** Instrument Serif dropped (maths set in Geist), uppercase SVG labels and Title Case headings turned into sentence case, numbered "Pillar 1." / "1." prefixes removed.
- **Logo:** the "O" text badge became the real mark (ring + orbiting green dot) with the wordmark, a breadcrumb to the page name, and the mark again in the copilot card and footer.
- **Hero:** engine picker sits beside the headline, lined up with the controls column, so the flowsheet starts higher.
- **Docs tabs:** sticky "On this page" outline on desktop, linkable tabs (`/simulator#guide`, `#explainer`, `#limitations`, `#roadmap`).

### Fake numbers found and replaced

| Was | Problem | Now |
|---|---|---|
| "Solve time 0.4 ms", "Residual < 10⁻¹⁰", "Balance error < 10⁻¹¹" | Typed in | Measured on every change in the browser |
| "Overhead cut 32.8%" | Script wrote to a missing id, never updated | Live vapour share by mass |
| Copilot "Optimise for a 50% cut" → 362.5 K | Gave an all-vapour drum | Bisection on the real solver, checks listed, preview ring on the slider, Apply to commit |
| T-x-y and P-T charts | Hand-drawn curves, invented critical point | Drawn from the same model the solver uses |
| Trace "Attached to HYSYS COM server", fixed timestamps | Not what runs in the browser | Real K-values, iterations, residuals |
| Guide slider ranges | Did not match the sliders | Corrected |

### Lessons

- **A demo that claims to "check every value" must actually check.** Run the suggestion through the solver and show the checks; never hardcode the answer.
- **Charts beside a live solver must come from that solver**, or the operating point visibly disagrees with the curves.
- **Snap tolerance matters:** a 0.5 K slider step was too coarse for a 3 K two-phase band; 0.1 K lets the copilot hit its goal.
- **Superscripts in Geist Mono fall back badly.** Use real `<sup>` elements for scientific notation.
- **Small SVG diagrams on phones:** let the diagram keep a 640px width inside a sideways-scrolling frame, start scrolled to the main object, and say "Drag sideways".
