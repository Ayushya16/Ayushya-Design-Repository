# Case Study: Optimaa Pitch Deck (Mix · Style D: Dark Product Deck)
> 7-slide startup pitch deck for Optimaa, an on-device assistant that learns a user's routine and pre-stages the next step. Built in Figma via `use_figma`, then exported to the website's deck viewer.
> Figma: [Assistive AI tech idea: Pitch Deck](https://www.figma.com/design/fjaJYRgj6kCZJ7NZCsLbsh) · frames `Optimaa · 01` to `Optimaa · 07` · Live viewer: [optimaa.vercel.app](https://optimaa.vercel.app) → "View the deck".

---

## 1. How It Got Here (Feedback Rounds)

| Round | Ask | What changed |
|---|---|---|
| v1 (original) | n/a | Dark background with lime and orange blobs, uppercase badges, "proactively executes next steps via direct software control". |
| v2 (light) | "Redo it with everything from the Dalberg chat and every repo." | Warm paper background, one green accent, one dark slide for contrast. Problem-stating titles, green keyword highlights, real graphics (DWSIM window, phone keyboard, day arc, learning curve, bar chart), low-opacity shapes, no em dashes, no italics, no numbered headers, one verified stat, unsourced claims cut. |
| v3 (dark) | "Dark themed, not black, and not the AI-slop blue / orange." | Moss-graphite palette below. Charts in off-white and graded greys with green only for the figure that matters. |
| Final | "Remove v1 and v2. Make the logo more prominent." | Old columns deleted, final frames moved left and renamed. Big logo lockup on the cover, logo + wordmark top-right on every other slide, page numbers bottom-right. |

Lesson: keep `Option N` / `vN` copies while iterating (taste profile §4), and **delete the old ones once the owner picks a final**. Leaving three decks in the file is clutter.

## 2. Style D Spec: Dark Product Deck

| Token | Value | Use |
|---|---|---|
| Background | `#1A1C18` (warm moss-graphite) | Every slide. Never `#000`. |
| Card | `#23261F` + hairline `rgb(255 255 255 / .08)` | Content cards, mock-up panels |
| Heading text | `#ECEAE2` (warm off-white) | Titles, numbers |
| Body text | light warm grey | Second half of each title, body |
| Accent | `#8BD7AA` (soft jade) | Keyword highlights, staged-value chips, "now" markers, the one bar that matters |
| Banned | AI blue, orange, amber, lime, purple | Anything that reads as default AI palette |

- **Canvas:** 1440×810. Same skeleton on every slide: label, title, content, small sources line.
- **Type:** Geist (headings 42px, body 16–21px) and Geist Mono (labels, numbers, sources). Same families as the website, so deck and site feel like one brand.
- **Titles state the problem in one line**, with the second half in grey: "Engineers retype the same simulation setup before every run. *Optimaa stages it, and the solver checks it.*"
- **Keyword highlights in jade**, chosen so reading only the highlights still tells the story.
- **Logo prominence:** cover has a 64px mark (off-white tile, dark ring, green dot) and a 44px wordmark top-left. Slides 2–7 have mark + wordmark top-right. Page number bottom-right.
- **Product mock-ups** sit in darker panels; the primary button ("Confirm & run") is off-white with dark text.
- **Background shapes** at low opacity, spread across the slide. No squiggles or wavy lines.

## 3. Slide Flow

1. **Cover:** big lockup, one-line promise (pre-fills, you confirm).
2. **Use case 1, process simulation (B2B first):** engineers retype the same DWSIM setup; live-looking DWSIM window with staged values, solver residual.
3. **Use case 2, non-technical teams (B2B):** a launch hops across 4 to 6 tools; discovery gates before integrations.
4. **Already on your phone (the precedent, not a use case):** iOS and Android keyboards already adapt to the next letter without a prompt. Labelled "Not our idea, but proof the idea works"; the keyboard mock-up is footnoted as not an Optimaa feature.
5. **Use case 3, older and disabled users (D2C):** the one external stat, verified: 149M Indians aged 60+ in 2022, 347M by 2050 ([UNFPA India Ageing Report 2023](https://india.unfpa.org/sites/default/files/pub-pdf/iar_2023_rgb_web.pdf)).
6. **How we build:** four rules with checkable numbers.
7. **What happens next:** decision cards, six-month plan, ₹5 lakh grant split and its 50/30/20 release.

Lesson: an existing feature that proves your idea (here, adaptive phone keyboards) is a precedent, not a use case. Label it as someone else's work on every surface: deck, site and video.

## 4. Content Integrity Calls

- Removed: "~35% accuracy", "Confidence 98.4%", "+140%", "Facebook updates", "direct software control" (overclaims).
- Every number comes from the owner's repos (solver residual, grant plan) or a checked public source.

## 5. Build Notes (Figma)

- Load Geist and Geist Mono styles before editing text.
- Bugs seen and fixed: a cover title overlapping its subtitle, a clipped last line in a decision card, an empty gap under a one-line title, a curve vector and its arc markers misaligned. Screenshot every slide after each script and measure text bottoms against card bottoms.
- Export each frame at 1440×810 PNG to the site's `public/slides/slideN.png` and update the viewer captions in the same change.

---

## 6. Optimaa v2: The General Black Deck (December 2026)

The deck was rebuilt as a **general deck to send anywhere**, not a grant application. It stays private: not on GitHub, not on the website.

| Round | Ask | What changed |
|---|---|---|
| Rebuild | "Make the pitch deck again, add something creative with the logo. Use my design repo for my preferences." | New deck in the Optimaa Figma folder, logo worked into the cover. |
| General, not grant | "I want this to be my general deck where I can send it everywhere." | The grant slide became a **market analysis** slide. |
| Founders | "Add the founders slide with photos from our LinkedIn." Then: drop the positions of responsibility, call it **"Who we are"** and add two lines on **"Why us"**. | Photo, name and email for each founder, a short "why us" line instead of a list of titles. |
| Darker, more visual | "Add more imagery, a graph and graphics in the middle. Change the theme to black." | Black deck with more charts and pictures between the text slides. |
| Space-tech hue | "The green hue on the cover is a nice touch. Add colourful things like that on the rest, a spacey, techy vibe. Still black overall." | The soft green glow from the cover repeats behind every slide. |
| Plan slide | "Map out every step, product, market and tech (not legal), over however long it takes, maybe a year." Then: **"Too text-heavy. This is too bad."** | A visual one-year roadmap: lanes for product, market and tech, short labels, ticks, few numbers. |
| Fewer numbers | "Use fewer numbers and be more vague, we don't have data to back them yet. Talk about the vision. Math-check the market numbers, I want those to stay." | Product claims became vision statements. Market figures kept, recalculated and cited. |
| Final | "Remove the other options and V1. One final number check, cite sources, export to PDF." Then: "The users are too prominent: cut their opacity and the area they cover by 15%." | Losers deleted, sources added, PDF exported to the local folder only. |

### v2 tokens

| Token | Value |
|---|---|
| Background | `#000000` (the owner asked for black this time: an explicit ask beats the "never pure black" default) |
| Accent | jade `#34d399` |
| Heading text | off-white `#ECEAE2` |
| Body / secondary | greys `#B4B2A9`, `#8F8D86` |
| Atmosphere | a soft green "space" glow behind each slide, low opacity |

### Lessons

- **A slide full of text is a failed slide**, however correct the content. Turn plans into lanes, ticks and short labels.
- **Pre-data startups talk vision, not metrics.** Only market-sizing numbers stay, and each one is recalculated and sourced.
- **Background people and illustrations must not compete with the content.** When asked to tone them down, change opacity *and* area.
- **The deck never goes on GitHub or the public site.** Export the PDF to the local folder.
- **Figma canvas background is `#1E1E1E`**, never the default `#E5E5E5`.
