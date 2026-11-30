# Websites: What I Like
> The website half of my design system. Learned from building and redesigning the Optimaa site (`optimaa.vercel.app`) and the flash separator simulator, with Vercel's Web Interface Guidelines, [taste-skill](https://github.com/Leonxlnx/taste-skill) and [unslop](https://github.com/heydamir/unslop) as the base.
> Read [`../../taste-profile.md`](../../taste-profile.md) and [`../../copy-and-data-integrity.md`](../../copy-and-data-integrity.md) first. Everything there (no fake numbers, no em dashes, human copy) applies to websites too.

---

## 1. The Rules That Matter Most

1. **One accent, used for meaning.** Neutral page (near-white `#FAFAFA` or near-black `#0A0A0A`), ink text, one accent colour for "live / confirmed / the thing that matters". Optimaa: emerald `#10B981` (ink version `#047857` for text on white).
2. **No AI-slop palette.** No AI blue (`#2563EB`, `#3B82F6`), no purple gradients, no blue-and-orange pairing, no amber glows. If dark, make it dark grey or moss, never pure black for large surfaces in decks.
3. **No coloured glows, no glassmorphism.** Soft layered neutral shadows only. A blurred header bar is fine (it is functional), glowing blobs are not.
4. **Left-aligned hero.** Big headline, short lead, two buttons, and a real product mock-up beside it (a live-looking app window that does something), not an abstract illustration.
5. **Sentence case everywhere.** No uppercase tracked eyebrow labels, no italic serif emphasis words. For emphasis inside a heading, drop the second half to 50% opacity: `Learns your routine. <span class="opacity-50">Sets up the next step.</span>`
6. **Interactive things must look interactive.** If a chart is clickable, it auto-cycles through its states with a pulsing halo on the active point, plus a small Pause/Play control. The cycle stops for good the moment the visitor picks a state. See [`motion.md`](motion.md).
7. **Brand moment on load.** A short intro (under 2.8s) with the animated logo, then the page enters. The logo is prominent in the hero, not only in the navbar.
8. **Motion is calm and purposeful.** One easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`), reveals that play once, everything off under `prefers-reduced-motion`. A flagship page can add the showpiece layer (smooth scroll, a pinned scene, a 3D moment, a playable logo): see [`motion.md`](motion.md) §7–8.
9. **Mobile is not an afterthought.** Tested at 360, 390, 430 and 768px with zero horizontal scroll and 44px tap targets. See [`mobile-and-qa.md`](mobile-and-qa.md).
10. **Every claim is real.** Remove unsourced figures ("~35% accuracy", "Confidence 98.4%", "+140%") rather than decorate with them. Label illustrative numbers in mock-ups as illustrative.

---

## 2. Tokens

Copy [`../snippets/tokens-and-motion.css`](../snippets/tokens-and-motion.css) (Tailwind v4 `@theme`).

| Token | Value | Use |
|---|---|---|
| `--color-canvas` | `#FAFAFA` | Page background (light sections) |
| `--color-ink` | `#0A0A0A` | Text, dark sections, primary button |
| `--color-signal` | `#10B981` | The one accent: live dots, confirmed states, focus ring |
| `--color-signal-ink` | `#047857` | Accent text on white (passes contrast) |
| Body grey | `neutral-600` / `neutral-400` on dark | Leads and body |
| Hairline | `rgb(0 0 0 / .08)` light, `rgb(255 255 255 / .09)` dark | Card borders |
| Selection | `#D1FAE5` bg, `#064E3B` text | `::selection` |
| Easing | `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` | All transitions |

**Dark sections** alternate with light ones for rhythm (hero dark, practice light, principles dark). Dark cards use a 4.5% to 1.5% white gradient fill and a 9% white hairline.

## 3. Type

| Role | Font | Size | Notes |
|---|---|---|---|
| Hero headline | Geist 500 | 44 / 64 / 76px (mobile / sm / lg) | `tracking-[-0.045em]`, `leading-[1.02]`, `text-wrap: balance` |
| Section title | Geist 500 | 34 / 44 / 52px | `tracking-[-0.035em]`, second half at 50% opacity |
| Lead | Geist 400 | 17 to 18px | `neutral-600`, `text-wrap: pretty` |
| Body / UI | Geist 400 to 500 | 14 to 16px | |
| Numbers, code, keys | Geist Mono | 11 to 13px | `tabular-nums` for anything that changes |
| Eyebrow | Geist 500 14px | sentence case | Optional index chip (`01`) in a small bordered box, mono |

Load from Google Fonts with `display=swap` and `preconnect`. Font features `'ss01', 'cv11'`.

**Banned:** Instrument Serif or any italic serif "accent word", uppercase letter-spaced labels, more than two families.

## 4. Layout

- Container `max-w-[1200px]`, gutters `px-4 sm:px-6 lg:px-8` (16px on phones).
- Sections `py-24` to `py-32`. One idea per section: eyebrow, title, lead, then one interactive exhibit.
- Cards: 1px hairline, `rounded-2xl`, layered soft shadow (`.card`). Hover lifts 2px (`.card-link`).
- Product UI shown inside an `.app-frame` window with a title bar (traffic lights in neutral grey, not colours).
- `scroll-padding-top: 88px` so anchor jumps clear the fixed navbar.

## 5. Components I Reuse

| Component | What it does | Where |
|---|---|---|
| `Logo` | Mark + wordmark; the dot orbits once on hover | `ambient-web/src/components/ui.tsx` |
| `AnimatedMark` + `AnimatedWord` | Hero logo: tile lands, ring draws, dot orbits and pings, letters rise; hover replays | [`snippets/motion.tsx`](../snippets/motion.tsx) |
| `Segmented` | WAI-ARIA tabs with arrow / Home / End keys | `ui.tsx` |
| `CountUp` | KPI counts up on scroll; final value without JS | `motion.tsx` |
| `useScrollReveal` | `data-reveal`, `data-reveal-group` (staggered), `data-draw` (lines scale in) | `motion.tsx` |
| `useAutoCycle` + `AutoToggle` | Chart cycles its states until touched; Pause/Play | `motion.tsx` |
| Deck viewer modal | 1440×810 slide PNGs exported from Figma, arrows, thumbnails, swipe on phones, takeaway caption | `DeckViewerModal.tsx` |
| Live product window | Fake app (DWSIM) where Optimaa fills values one by one, solver turns "Converged", Confirm / Replay | `Hero.tsx` |
| `DotGrid`, `RotatingText`, `Magnet`, `Marquee` | Hero texture, cycling use-case line, buttons that lean to the cursor, routines strip | [`snippets/bits.tsx`](../snippets/bits.tsx), from React Bits. See [`components.md`](components.md) |
| `SlideToConfirm`, `ScrollIndex`, `CopyButton` | Confirm by sliding, section rail, copy with tick | `bits.tsx`, from Kokonut UI |
| `ParticleLogo` | Big floating logo made of particles; scatters under the cursor, bursts on click | `bits.tsx` |
| `useSmoothScroll`, `useHeroScroll` | Lenis + GSAP ScrollTrigger page layer | [`snippets/scroll.tsx`](../snippets/scroll.tsx) |
| `PatternScene` | Pinned Three.js interlude, noise → rows → logo | [`snippets/PatternScene.tsx`](../snippets/PatternScene.tsx) |
| Contact card | Email, Write an email, Copy address, three reasons to write | `ContactSection.tsx`. See [`components.md`](components.md) §3 |

## 6. Accessibility Floor (Vercel Web Interface Guidelines)

- Skip link, visible `:focus-visible` ring (2px accent, 2px offset), keyboard path through everything.
- Real `<button>` for actions, `<a>` for navigation. Icon buttons have `aria-label`.
- Modals: `role="dialog"`, `aria-modal`, focus moved in and restored on close, Escape closes, body scroll locked.
- `aria-live="polite"` on text that changes when a chart state changes.
- Colour is never the only signal (labels beside the accent dot).
- `touch-action: manipulation` on controls, `-webkit-tap-highlight-color: transparent`.
- `translate="no"` on the brand name.

## 7. Deck ↔ Site

The site carries the pitch deck. Export each Figma slide at 1440×810 to `public/slides/slideN.png`, show them in the deck viewer with a one-line takeaway per slide, and re-export whenever the Figma deck changes so the two never drift. The deck palette and the site do not have to match (dark deck, light site is fine) but the logo, wording and numbers must.

## 8. Before You Call It Done

- [ ] Unslop pass: no glows, no gradient text, no emoji labels, no uppercase labels, no italic serif, spacing on one scale.
- [ ] Every number traced to a source or removed.
- [ ] Reduced motion: page fully usable, intro hidden, final states shown.
- [ ] Mobile audit passes ([`mobile-and-qa.md`](mobile-and-qa.md)).
- [ ] Security headers on every route ([`ship-and-secure.md`](ship-and-secure.md)).
- [ ] Screenshots taken and actually looked at, desktop and phone.
- [ ] Security review run on every site before it is shared.
- [ ] A table of every live link handed back at the end.
