# Websites: Motion
> How my sites move. Code lives in [`../snippets/`](../snippets/).
> Two layers: a **base layer** (sections 1 to 6) that is CSS plus a few lines of React and goes on every site, and a **showpiece layer** (sections 7 and 8: Lenis, GSAP ScrollTrigger, Three.js, a playable particle logo) for a flagship page like a startup landing page.

---

## 1. Principles

- **One easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo out). The intro uses `cubic-bezier(.22,1,.36,1)` and `(.65,0,.35,1)` for the exit.
- **Plays once.** Reveals and count-ups fire the first time they enter the viewport, then hand control back to hover transitions.
- **Motion carries meaning.** The logo's dot orbiting the ring is the product idea ("it observes, then acts"). Auto-cycling charts tell people they can click. Lines drawing in show a sequence.
- **Reduced motion is a first-class state.** Under `prefers-reduced-motion: reduce`: no intro, final values shown, no infinite animations, `animation-delay: 0s !important` so nothing stays hidden waiting for a delay.

## 2. Intro Sequence (every page, every link)

Snippet: [`intro.html`](../snippets/intro.html). Pure CSS, runs before React loads, so there is no flash.

| Time | What happens |
|---|---|
| 0s | White full-screen overlay. The mark tile pops in with a slight turn (`scale .4, rotate -20deg` → none). |
| 0.25s | The ring draws itself (`stroke-dashoffset` 48 → 0). |
| 0.3s | The green dot scales in and orbits the ring once. |
| 1.05s | The wordmark unrolls to the left of the mark (animated `max-width`), so the mark visibly slides right. Letters slide in 0.04s apart. |
| 2.05s | The lockup lifts and fades; the overlay fades out (0.7s). |
| 2.1s+ | Page entrance animations start (`.enter-1` … `.enter-5` at 2.25s to 2.8s). The hero logo animation starts at 2.1s. |

Rules: `pointer-events: none` on the overlay so it never blocks a click; smaller sizes under 600px; the same intro on every page of the product (main site and simulator) so all links feel like one product.

## 3. Logo Animation

`AnimatedMark` in [`motion.tsx`](../snippets/motion.tsx), keyframes in [`tokens-and-motion.css`](../snippets/tokens-and-motion.css) under "Logo animation".

- Tile lands (`mark-in`), ring draws (`ring-draw`), dot orbits from -320° (`dot-orbit`), one soft ping when it settles (`dot-ping`).
- Letters of the wordmark rise one by one (`AnimatedWord`, 0.05s stagger).
- Hover replays it (re-key the SVG, add `.mark-replay` to zero the delays).
- Navbar logo: the dot does one quick orbit on hover / focus only.

## 4. Scroll Reveals

`useScrollReveal()` once in `App`. Mark up the page with attributes:

```html
<div data-reveal="">…</div>                 <!-- fades and rises 22px -->
<div data-reveal-group>…cards…</div>        <!-- children stagger 90ms, capped at 6 -->
<div data-draw="" class="h-px bg-black/10"></div>  <!-- line scales in from the left -->
```

The `.js-reveal` class is added by the hook, so with JS off nothing is hidden. After 1.5s the attribute is removed so hover transitions are not fighting the reveal transition.

## 5. Auto-Cycling Interactive Charts

The fix for "I know it's clickable, but people won't". `useAutoCycle(values, setValue, ms)` plus `<AutoToggle>`:

- Cycles states every ~2.4s (e.g. 24h → 48h → 0h on a learning curve; Family video call → Games → Devotional on an accessibility home screen).
- The active point gets a `.pulse-halo` (scales 0.7 → 2.4, fades, 1.8s loop).
- A small mono "Pause / Play" button with `aria-pressed`, and the hint "Tap a point to explore" on wider screens.
- Any manual pick calls `stop()`: the visitor is now in control and it never restarts by itself.
- On phones, a pick also scrolls the detail panel into view (`scrollIntoView({ behavior: 'smooth', block: 'center' })` under 640px or 768px) so the tap visibly does something.

## 6. Small Stuff

| Effect | Class | Note |
|---|---|---|
| Button hover / press | `.btn` | -1px lift, `scale(.98)` on press |
| Link underline draws | `.link-draw` | 1px underline grows from the left |
| Card hover | `.card-link` | -2px lift, deeper shadow |
| Live status | `.ping-soft`, `breathe` | Only on things that are actually live |
| Flowing connector | `.flow-dash` | Dashed SVG stroke moving along a pipe |
| Typing caret | `.caret` | Product mock-ups only |
| KPI count-up | `<CountUp to={80} prefix=">" suffix="%" />` | Final value rendered first, so no layout jump |

## 7. Scroll Storytelling (Showpiece Layer)

Asked for by name on Optimaa: "use three.js, GSAP ScrollTrigger and Lenis to scroll animate the main site". Code: [`scroll.tsx`](../snippets/scroll.tsx) and [`PatternScene.tsx`](../snippets/PatternScene.tsx).

| Piece | What it does | Rules |
|---|---|---|
| **Lenis** smooth scroll | Whole page glides; in-page links glide to their section | Drive it from `gsap.ticker` and call `ScrollTrigger.update` on scroll. `prevent` dialogs and the phone menu. Pause it with `lockScroll(true)` while an overlay is open, and pass `force: true` to `scrollTo` so menu links still work while paused. Lenis already honours `scroll-padding-top`, so do not add a second offset. |
| **Hero scroll scene** | Headline drifts up and fades, the floating logo rises away, the product window tilts up from `rotateX(14deg)` into place | Scrubbed, `ease: 'none'`. Mark targets with `data-hero-copy`, `data-hero-logo`, `data-hero-window`. |
| **Pinned explainer** ("How it works") | Pins on desktop; scrolling steps through Watch → Learn → Stage; clicking a step scrolls to it | Phones keep tap and autoplay instead: pinning on a small screen feels cramped. |
| **3D interlude** (Three.js) | One particle field morphs as you scroll: scattered noise → five identical rows → the logo in 3D, with a caption per state; tilts a little with the mouse | The morph mirrors the product idea. Hold on each state so the caption can be read (hold, morph, hold, morph, hold). Lazy-load Three.js when the section is a screen away (~190 KB). Fewer particles on phones. No additive blending (that is a glow). |
| **Scroll-speed marquee** | The routines strip speeds up with scroll velocity and runs backwards when you scroll up | `gsap.quickTo` on `playbackRate`, settles back to 1 after 160ms. |
| **Section rail** | Thin lines on the right edge of wide screens, label on the active one | Every section maps to the nearest listed entry above it, so unlisted sections still highlight correctly. Add an entry when you add a section. |

**Reduced motion:** Lenis is never created, nothing pins, the 3D scene shows its final state (the logo), the marquee stops and becomes horizontally scrollable.

**Budget:** smooth scroll + GSAP added ~55 KB to the main bundle. Anything heavier loads lazily.

## 8. Playable Logo (Showpiece Layer)

Asked for as "a levitating playable logo on the top right, a big one, to cover the white space; the mouse moves and particles disintegrate". Code: `ParticleLogo` in [`bits.tsx`](../snippets/bits.tsx).

- The mark is rasterised off-screen and every 4th pixel becomes a particle. The accent dot is its own cluster that orbits the ring, matching the logo animation.
- It assembles from random positions **after** the intro finishes (~2.3s), then floats (sine bob, ±9px).
- Particles within 70px of the cursor are pushed away and spring back. Click (or Tab + Enter) bursts it; it reassembles in ~2s.
- Only on screens ≥1280px, where the empty space exists. Still logo under reduced motion. Stops animating when scrolled out of view.

## 9. Don'ts

- No motion that is not one of: brand moment, "this is interactive", live status, or a scroll scene that explains the idea.
- No cursor followers or trails on their own. Cursor effects are fine when they act on a real object (the particle logo, the dot grid, magnet buttons) and only with a fine pointer.
- No confetti, no parallax layers for decoration, no scroll-jacking outside a deliberate pinned scene.
- No delays longer than the intro; content must be readable by ~3s after load.
- Never animate layout properties in loops (`width`, `top`); use `transform` and `opacity`. The one exception is the intro's single `max-width` unroll.
- No glow: no additive blending in WebGL, no coloured box-shadows.

## Micro-interactions (shared layer)

Drop-in files: [`snippets/micro.css`](../snippets/micro.css) and [`snippets/micro.js`](../snippets/micro.js). Load both on every page of a site: React app, static blog, tools and admin. They come from the Optimaa site, December 2026.

Rules that held up:
- **Answer every press.** A pressable element sinks a fixed ~3px, whatever its size, using `scale = 1 - min(.04, 6/size)`. Press in about 80 ms and spring back in about 280 ms with overshoot. Keyboard Enter and Space get the same press.
- **Keep it small.** Hover motion stays within 2–4px. Use the individual `scale` and `translate` properties so they never fight existing `transform` animations.
- **Hover, active and focus on everything interactive.** Focus rings animate `outline-offset` in rather than blinking on.
- **Point where it goes.** Arrow icons lean 2–3px in their direction on hover. Mark icons with an attribute (`data-dir`), never a class, because React may rewrite `className`. Wrap text arrows (→) only on static pages, never inside React's root.
- **Errors move, success speaks.** An invalid field shakes once, for 360 ms. Copy actions show a short "Copied" bubble at the element.
- **Articles:** add a 2px reading-progress line and a "#" copy-link button on each heading with an `id`.
- **Touch haptics:** `navigator.vibrate(6)` on button clicks only (not links), Android only.
- **CSP:** ship the layer as files, not injected `<style>`, so it also runs under a strict `style-src 'self'` such as on admin pages.
- Calm all of it under `prefers-reduced-motion`.
- Add the layer to any page generator's template too, not just the built pages.
