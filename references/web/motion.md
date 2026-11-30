# Websites: Motion
> How my sites move. Code lives in [`../../snippets/web/`](../../snippets/web/). Everything here is CSS or a few lines of React; no animation library.

---

## 1. Principles

- **One easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo out). The intro uses `cubic-bezier(.22,1,.36,1)` and `(.65,0,.35,1)` for the exit.
- **Plays once.** Reveals and count-ups fire the first time they enter the viewport, then hand control back to hover transitions.
- **Motion carries meaning.** The logo's dot orbiting the ring is the product idea ("it observes, then acts"). Auto-cycling charts tell people they can click. Lines drawing in show a sequence.
- **Reduced motion is a first-class state.** Under `prefers-reduced-motion: reduce`: no intro, final values shown, no infinite animations, `animation-delay: 0s !important` so nothing stays hidden waiting for a delay.

## 2. Intro Sequence (every page, every link)

Snippet: [`intro.html`](../../snippets/web/intro.html). Pure CSS, runs before React loads, so there is no flash.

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

`AnimatedMark` in [`motion.tsx`](../../snippets/web/motion.tsx), keyframes in [`tokens-and-motion.css`](../../snippets/web/tokens-and-motion.css) under "Logo animation".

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

## 7. Don'ts

- No parallax, no scroll-jacking, no cursor followers, no confetti.
- No infinite animation that is not either "live status" or "this is interactive".
- No delays longer than the intro; content must be readable by ~3s after load.
- Never animate layout properties in loops (`width`, `top`); use `transform` and `opacity`. The one exception is the intro's single `max-width` unroll.
