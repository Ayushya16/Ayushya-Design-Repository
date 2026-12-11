# One-Slider Style Library (Teardowns & Thesis Pages)
> Eight distinct visual styles, each proven on a real 1440 × 810 one-page breakdown (six company teardowns, two VC thesis analyses). Use this when a single page has to carry a full argument: claim title, story panels, sourced numbers, a bet, and a news clipping. Every style still obeys [taste-profile.md](../../taste-profile.md) and [copy-and-data-integrity.md](../../copy-and-data-integrity.md).
>
> Build code for all of them: [one-slider-recipes.md](one-slider-recipes.md). Worked example and lessons: [../case-studies/product-teardowns.md](../case-studies/product-teardowns.md).

---

## 1. The Shared Skeleton (every style uses it)

The style changes the skin, never the bones. A reader who has seen one page can read all eight.

| Block | What goes in it | Rules |
|---|---|---|
| **Kicker** | `COMPANY TEARDOWN · SECTOR · MARKET` or `VC THESIS ANALYSIS · FIRM · MARKET` | Mono, 12px, letter-spaced, muted. No pill box. |
| **Claim title** | The whole argument in one sentence pair, e.g. *"Sarvam Won the Sovereign Bet. Now Someone Has to Pay"* | **One line only** (≤ ~55 characters at 36–38px). One word in the accent colour. Title Case. |
| **Subtitle** | One sentence on why, 16–18px | Keep to one line if you can; each extra line costs the body ~23px. |
| **Logo** | The company's real, current logo, top-right | Official SVG from the company's own site, never redrawn, never typed as text. See §4. |
| **The Job** | The customer's job, told as a tiny scene | Concrete person, concrete moment. No jargon. |
| **How It Works / How They Play** | 3–4 bold-lead-in lines (`Label: detail`) | Lead-in before the colon is bold. |
| **The Numbers** | 1–2 comparison charts + 1–2 stat tiles | Every number compared to something, sourced on the tile, never repeated anywhere else on the page. |
| **What Works / Where It Holds** | 2–3 bold-lead-in lines | Mechanisms, not adjectives. |
| **What Breaks / Where It Could Crack** | 3–4 bold-lead-in lines | Honest, specific, dated. |
| **My Bet / My Read** | The one solid accent block. Named idea + Why / Risk / Watch | Ends with a pill: *"My idea, not a {Company} feature"* or *"My read, not {Firm}'s stated view"*. |
| **In The News** | Outlet, exact headline, date | Verbatim headline. Dotted box. |
| **Footer** | Sources line (left) + `Designed in Figma by Ayushya Ramesh Ojha` (right) | No page numbers, no teardown dates. |

**VC thesis pages** swap the company blocks for: *The Thesis (in their words, a real quote)* · *How They Play* · *Track Record* · *Where It Holds* · *Where It Could Crack* · *My Read*.

---

## 2. The Eight Styles

### 01 · Maximalism (Zepto)
- **Feel:** loud, poster-like, every tile a different saturated colour, sticker callout ("10 MIN? worth it at this burn?").
- **Canvas:** cream `#FFF1DC`; brand band in Zepto purple `#950EDB` across the header.
- **Tiles:** solid fills: lime `#B8F04A`, lavender `#C9A7FF`, teal `#00A88F`, orange `#FF6B1A`, saffron `#FFB800`, pink `#FF3D7F`; ink `#14110F` 2px borders with offset shadow.
- **Type:** Anton (all-caps title), Bricolage Grotesque (headings/body), Space Mono (labels, sources), DM Serif Display (accents).
- **Signature moves:** rotated circular sticker, taped news clipping, bold one-line takeaway bar in ink with one word in lime.
- **Use for:** consumer brands that are themselves loud. Breaks the "dotted boxes" rule on purpose; keep it to brands that earn it.

### 02 · Dark Product Deck (CRED)
- **Feel:** premium, quiet, members-club.
- **Canvas:** near-black olive `#1A1C18`, cards `#23261F`; ivory text `#ECEAE2`, muted `#8E8B82`; one mint accent `#8BD7AA`, sand `#E6DCC3`.
- **Type:** Geist + Geist Mono only.
- **Signature moves:** hairline dividers, big stat numerals in ivory, mint used for exactly one emphasis per block.
- **Use for:** fintech, luxury, anything whose brand is restraint.

### 03 · Swiss Grid on Newsprint (Rapido)
- **Feel:** International Typographic Style; strict 12-column grid on crinkled paper.
- **Canvas:** white with a crinkled-newsprint texture image; ink `#111111`, greys `#444444` / `#8C8C8C`; one brand yellow `#F8CB19`.
- **Type:** Inter only (Black for titles, Medium/Regular body).
- **Signature moves:** big section numerals `01 02 03` as structure (allowed here because Swiss *is* the numbering), flush-left ragged-right text, yellow blocks as the only colour.
- **Use for:** mobility, logistics, any "the model is clever" story.

### 04 · Neorealism Case File (BluSmart, post-mortem)
- **Feel:** a police/forensic case file for a company that died.
- **Canvas:** paper `#ECEAE4` / `#F4F0E6`, ink `#151515`, stamp red `#B3261E`; brand blues `#2B3990` and green `#1E9E48` only in the logo/evidence.
- **Type:** Courier Prime (typed file notes), Roboto Condensed Bold (labels), Archivo Black (title), DM Serif Display (pull lines).
- **Signature moves:** rubber stamp ("BOOKINGS SUSPENDED") rotated across a corner, evidence clippings, Worked / Broke / In Hindsight instead of Works / Breaks / Bet.
- **Use for:** failures, shutdowns, scandals.

### 05 · Bento Grid (Sarvam AI)
- **Feel:** modern product-launch bento, but warm and Indian rather than Apple-grey.
- **Canvas:** warm paper `#F3EEE4`; ink `#1B1815`; saffron `#EF6A2E` (accent + bet block); indigo `#2A2C6B` (second data colour); sand `#DCD3C3` (comparison bars); muted `#6E665C`.
- **Grid:** 4 columns × 324px, 16px gutters (x = 48, 388, 728, 1068). Two rows whose height is computed from the space left under the subtitle. The Numbers tile spans two columns; the bet tile spans the right column down to a clipping tile.
- **Tiles:** no fill, 1.5px ink stroke, 22px radius. Stat tiles inside: dotted `[2,4]`, 16px radius. One solid saffron tile (the bet).
- **Type:** Bricolage Grotesque ExtraBold/Bold (title, tile heads, numerals), Inter 13/19 (body, Semi Bold lead-ins), JetBrains Mono (kicker, sources, captions). Noto Sans Devanagari / Tamil / Bengali for the script strip.
- **Signature moves:** "नमस्ते வணக்கம் নমস্কার" script strip in indigo at the bottom of The Job; Devanagari name under the logo (सर्वम्, "all" in Sanskrit); rounded pill bars in charts.
- **Use for:** AI, developer platforms, anything modular.

### 06 · Packaging Spec Sheet (boAt)
- **Feel:** the back of the product box: nutrition-facts label, barcode, spec rows.
- **Canvas:** box black `#0F0F0F`; paper panels `#F2EFE8` (square corners, no radius); ink `#111111`; brand red `#E1251B`; label grey `#BDB8AE`; small print `#555049`.
- **The "Business Facts" label (left column):** Archivo Black 30 title → 10px ink rule → rows (Archivo Narrow Bold label left, Archivo Black value right-aligned, 12.5px grey sub-line) separated by 1px rules; 5px rules between sections (Revenue Mix, Market Position, Listing); mini horizontal bars inside the mix rows; tiny Space Mono source footnote pinned to the bottom.
- **Type:** Archivo Black (title, heads, values), Archivo Narrow 15/20 (body; condensed lets more fit), Space Mono (kicker, captions, barcode legend).
- **Signature moves:** barcode under the logo (deterministic bar pattern, legal-name legend), red solid bet panel with a black pill, white dotted clipping box on black.
- **Use for:** consumer hardware, FMCG, D2C brands.

### 07 · Blueprint (Elevation Capital, VC thesis)
- **Feel:** an architect's drawing. The firm is called *Elevation*, so the thesis is drawn as an architectural **elevation** of a building.
- **Canvas:** blueprint navy `#123659` with a drawn grid (1px white lines every 24px at 3.5% opacity, every 120px at 9%). Panels fill with the canvas colour so the grid only shows in the gutters.
- **Colours:** white `#FFFFFF` / text `#F1F5FA`, pale blue `#A9C3DE` (captions), amber `#FFB547` (the one accent + bet block, dark text `#0F2A45` on it), steel `#5F84AD` (comparison bars). Logo keeps its own blue `#3183FF`. Never AI-blue `#2563EB`.
- **Containers:** dotted `[2,4]` white strokes at 55%, 2px radius.
- **Type:** IBM Plex Sans Condensed (title, heads, quote, numerals), IBM Plex Sans 13/19 (body), IBM Plex Mono (labels, dimensions, sources).
- **Signature moves:** the building drawing (ground floor "PAYMENTS: UPI", first floor "CONNECTIVITY", top floor in amber "AI THAT SELLS EXPERTISE", pitched roof, hatched ground line, dimension lines labelled *ALREADY BUILT* / *FUND IX BETS HERE*); an engineering **title block** bottom-right that holds the designer credit (SHEET / SCALE: NOT TO SCALE / Designed in Figma by …).
- **Use for:** investment theses, strategy "stack" arguments, anything about layers built on layers.

### 08 · Topographic Field Map (Peak XV, VC thesis)
- **Feel:** a hiking map. The firm is called *Peak* XV, so the page is a terrain map and returns are drawn as mountains.
- **Canvas:** map paper `#EEE7D7`; contour lines `#B3A57F` at 75% opacity, generated as concentric wobbly rings (one hill behind the logo top-right, one bottom-left). Panels fill with the canvas colour so contours show only in gutters.
- **Colours:** forest ink `#1F2A24`, pine green `#2E5A45`, trail orange `#D9542B` (accent + bet block), sand `#C9BD9E`, muted `#6B6555`. Logo keeps its purple `#8039FF`.
- **Containers:** dotted `[2,4]` ink strokes at 60%, 4px radius.
- **Type:** Fraunces Bold/SemiBold (title, heads, numerals; the serif reads "map legend"), Inter 13/19 (body), IBM Plex Mono (labels, sources).
- **Signature moves:** **peak chart**: IPO multiples drawn as overlapping triangle mountains on a baseline, height proportional to the multiple, value in Fraunces above each summit, name in mono under the base; panel names like *Base Camp: Surge*, *The Climb*, *Where It Could Slip*.
- **Use for:** growth stories, returns, "the climb" narratives.

---

## 3. Picking a Style

1. **Let the name or the business suggest the metaphor.** Elevation → elevation drawing. Peak XV → topographic map. boAt sells boxed gadgets → packaging label. BluSmart died → case file. This is what makes a page memorable.
2. **Match the brand's own temperature.** Loud brand (Zepto) → maximalism. Quiet brand (CRED) → dark deck.
3. **Never repeat a style within a set.** Eight pages, eight looks, one skeleton.
4. **Pull the real palette** from the company's logo and site; add at most two neutral support colours and one accent for the bet block.

## 4. Logos: Real, Current, Clean

1. Fetch the company's homepage (`curl -A "<browser UA>"`) and grep for `logo|brand` assets (`.svg` first).
2. If the logo is inline, extract the `<svg>` from the header (the first large `<svg>` in the nav).
3. Clean it: drop `class`, `vector-effect`, `preserveAspectRatio`; set explicit `width`/`height`; inline any `<style>` classes as `fill`; swap `currentColor` and `black` for the slide's ink/white. **Keep brand accent colours** (boAt red, Elevation blue, Peak XV purple).
4. Render a preview (headless Chrome over an HTML page with each slide's background) before importing.
5. Import with `upload_assets` (SVG → editable vectors) and position top-right, scaled by height (34–50px).
6. Check for scripts or external hrefs in any downloaded SVG before using it.
