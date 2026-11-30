# Websites: Mobile and QA
> "Check that the mobile version works just as well" is a standing request. Do it before reporting any site as done.

---

## 1. Mobile Rules

1. **Zero horizontal page scroll** at 360, 390, 430 and 768px. `overflow-x: clip` on `body` as a backstop, but fix the real cause. Wide content (tables, formulas, code) scrolls inside its own `overflow-x: auto` box.
2. **Tap targets ≥ 44px** (`min-h-11`) for every button and standalone link. Exception: realistic mock-ups (a phone keyboard's keys can be phone-sized).
3. **Full-screen mobile menu** must render *outside* any element with `backdrop-filter` or `transform`. Those create a new containing block, and a `position: fixed` child becomes invisible or clipped. Render the panel as a sibling of `<header>` (fragment), `z-40`, header `z-50`. Lock body scroll while open; pad the bottom with `env(safe-area-inset-bottom)`.
4. **Deck / carousel viewers:** hide overlay arrows on phones (`hidden sm:inline-flex`) so they don't cover slide text; put an arrow row under the slide with "Swipe or tap the arrows"; support swipe (touchstart → touchend, 40px threshold).
5. **Tap results must be visible.** If tapping a chart point changes a panel below the fold, scroll it into view on small screens.
6. **Card headers wrap.** Label + badge rows use `flex flex-wrap gap-x-4 gap-y-3`, never a squeezed single row.
7. **Type scales down, not off.** Hero 44px on phones, section titles 34px. The intro lockup shrinks under 600px.
8. **Admin and tools work on phones too:** forms full width, lists readable, no hidden-but-clickable buttons (`[hidden] { display: none !important }` so a `.btn { display: inline-flex }` rule can't override the `hidden` attribute).

## 2. QA Script

[`../../snippets/web/mobile-audit.mjs`](../../snippets/web/mobile-audit.mjs) drives headless Chrome over CDP (no Playwright needed):

```bash
node mobile-audit.mjs https://your-site.vercel.app/ out/home 390 844 6
```

It emulates an iPhone (touch, DPR 2), scrolls the whole page so reveals fire, then prints JSON with:
- `scrollWidth` vs viewport width (must be equal),
- every element poking past the viewport that is not inside a scroller,
- every interactive element smaller than 24px,
- and saves N viewport screenshots. **Open and look at them.**

Run it at 360, 390, 430, 768. Then drive the interactions by touch (`Input.dispatchTouchEvent`): open the menu, open the deck, swipe, press steppers, log in to admin. A launch with no interaction is not a test.

## 3. Desktop Checks

- 1280 and 1440 wide screenshots of every section.
- Keyboard only: Tab through the page, tabs respond to arrow keys, modal traps focus, Escape closes.
- Reduced motion emulated (`Emulation.setEmulatedMedia` with `prefers-reduced-motion: reduce`): nothing is left invisible.
- Hard refresh after deploys; CDN caches can show the old version for a few minutes.

## 4. Report Format

Tell the owner, in plain words: what was broken and is now fixed, what already worked at every width, and what was left as is on purpose (with the reason).
