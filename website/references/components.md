# Websites: Interaction Components
> How I borrow from component libraries. The brief: "Use [React Bits](https://reactbits.dev/), [Watermelon UI](https://ui.watermelon.sh/) and [Kokonut UI](https://kokonutui.com/). Pick out whatever best fits. It should look good in the end, like a combination of everything."

---

## 1. How to Borrow

1. **Pick for meaning, not for flash.** Each piece must say something about the product. A slide-to-confirm belongs where nothing should run until the user confirms.
2. **Rebuild, don't install.** Re-create the idea in a few dozen lines with no new dependency, on the site's own tokens.
3. **Strip the AI tells.** Remove glows, gradients, sparkle icons and neon. One of the borrowed demos shipped a sparkle icon; it was replaced with the logo.
4. **Every piece gets three states:** fine pointer (full effect), touch (still works, no hover tricks), reduced motion (still and usable).
5. **Keyboard path for everything.** Sliders confirm on Enter, Space or →; bursts work on Tab + Enter.
6. **Say what you used and what you skipped.** Watermelon UI was skipped because its pages list categories, not components. Report that rather than forcing something in.

## 2. Pieces That Worked

| Piece | Source | Where it went | Why it fits |
|---|---|---|---|
| `DotGrid` | React Bits (Dot Grid) | Behind the dark hero | Faint white dots that turn mint near the cursor. Still on phones. |
| `RotatingText` | React Bits | Under the hero headline | Cycles the use cases in one line. Screen readers get all of them at once. |
| `Magnet` | React Bits | Main hero buttons | They lean toward the cursor (strength 0.22). Fine pointer only. |
| `Marquee` | React Bits (Logo Loop) | Strip of real examples under the hero | Pauses on hover and focus; follows scroll speed (see `motion.md` §7). |
| Animated list + stepper | React Bits | "How it works" section | Plays itself until tapped; pins on desktop scroll. |
| `SlideToConfirm` | Kokonut UI | Replaced a plain confirm button in a demo | Makes confirming a deliberate act. |
| `ScrollIndex` | Kokonut UI | Right edge, ≥1400px | Section rail; `mix-blend-mode: difference` so it reads on dark and light. |
| `CopyButton` | Kokonut UI (save status) | Contact card | Copy icon morphs into a tick; falls back to "Select and copy". |
| `ParticleLogo` | Asked for directly | Hero top right, ≥1280px | Fills empty space with something playable. See `motion.md` §8. |

## 3. Contact Card

Every product site gets one, in its own section near the end.

- The email address shown in full, a **"Write an email"** button (`mailto:` with the brand name prefilled in the subject, e.g. `Brand: `), and a **"Copy address"** button with tick feedback.
- Beside it, three concrete reasons to write, taken from the use cases. No generic "Let's talk!".
- The address also goes in the navbar ("Contact"), the closing section's main button and the footer.
- **Privacy check before publishing:** if the address contains a student ID or anything personal, say so and offer to swap it. Keep it off videos and images, where it can't be changed later.

## 4. Navbar Primary Button

The top-right button goes to the most convincing thing you can **do**, not read. For a product with a live demo, that is **"Try the demo"**, with the deck moved to the hero, the closing section and the phone menu. The live tool links back to the main site through its logo.

Below 1024px, switch to the phone menu once the navbar holds more than about five links, rather than squashing them.
