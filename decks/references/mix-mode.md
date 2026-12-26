# Mode 2: Mix (Professional Rigour × Funky Personality)
> The middle bucket. Consulting-grade evidence (claim titles, real sourced data, charts, alignment) carried by a personal or narrative voice (stories, illustrations, icons, dotted boxes, quotes, news cards, characterful fonts).
> Formerly "Medium (Editorial)". Four proven styles live here: **A. Client-Brand Story** (default), **B. Dark Data Story**, **C. Editorial (The Ken)**, **D. Dark Product Deck** (startup pitch).
> Read `taste-profile.md` first; it overrides anything below.

---

## When to Use Mix

- One-slide applications and "tell us about a topic you care about" briefs.
- Consulting / development-sector pitches where the audience wants both proof and a point of view.
- Case competitions where narrative matters as much as numbers.
- Any time Professional feels too dry and Funky too loud.

## Shared Mix Invariants

1. **Claim title, big.** 34–38px, states the problem or thesis. Subtitle 15–17px.
2. **Story arc in the layout.** Three panels, left to right: micro (what I saw) → macro (the pattern at scale) → application (what I did, what I think, why here). Each panel top to bottom.
3. **Containers:** dotted outline boxes (`dashPattern [2,4]`, no fill). One solid accent block for the thesis line. One light/sand block for a reflection. Nothing else.
4. **Evidence density:** hero stat + one grouped bar chart with legend + 2–4 stat tiles with comparisons + optional news headline cards with real logos. Sources on every tile and a sources line at the bottom.
5. **Personality:** one purposeful illustration, outline icons (white circle, accent ring), one emphasised word in accent, a short real quote.
6. **No:** arrows, numbered column badges, tinted boxes, timelines that steal focus, solution-heavy halves.

---

## Style A: Client-Brand Story (Default for Applications)

Canonical build: [`case-studies/dalberg-one-slide.md`](../case-studies/dalberg-one-slide.md). Two more: [two-slide case deck](../case-studies/two-slide-case-deck.md) and, for partner proposals, [Conquest](../case-studies/conquest-partner-proposals.md).

- **Canvas:** white `#FFFFFF`.
- **Palette:** the client's real brand colours, pulled from their website HTML/CSS (count hex frequencies; the most-used saturated colour is the accent). Example (Dalberg): maroon `#881946`, sand `#F5D59A`, darker sand `#D9A94E` for comparison bars, charcoal `#313131` / `#494949`, light `#F1F3F9`.
- **Type:** the client's site typeface if it is on Google Fonts (Dalberg: Funnel Display for headings and numbers, Funnel Sans for body). Otherwise a close neutral grotesk.
- **Grid:** 3 equal panels (≈420px each) with 20–30px gutters, margins 60–80px.
- **Panel 1 (micro):** two dotted story boxes, each with a filled or outline icon, 3–5 lines of story, and one italic accent-coloured reflection line. Illustration below. Solid accent block "What it changed in me" at the bottom.
- **Panel 2 (macro):** hero stat → grouped bar chart (focus group in accent, comparison in darker neutral, legend top) → two stat tiles → "In the news" 3 cards (logo, exact headline, date, link) → two-column icon list ("Where the gap sits" / "Who can fix it").
- **Panel 3 (application):** dotted box on what I built, sand perspective box, icon list of what would move it, dotted "Why [firm]" box naming the firm's real programmes, quote, link to a one-page note.

## Style B: Dark Data Story (Owner's Own Theme)

Used for the original version of the same slide (Options 6–7). Good when no client brand applies and the deck should feel personal and a bit bold.

- **Canvas:** dark charcoal-to-teal linear gradient. Faint geometric line shapes (circles, triangles, plus marks) at ~6–10% opacity as texture.
- **Palette:**
  - Ivory text `#F5F2EB` (`{ r: 0.96, g: 0.95, b: 0.92 }`)
  - Amber `#F2B859` (`{ r: 0.95, g: 0.72, b: 0.35 }`) for every number, chart bar, heading underline, title bar and tag (dark text on amber tags)
  - Sky blue `#66A3F7` (`{ r: 0.40, g: 0.64, b: 0.97 }`) for section headings
  - Box borders: ivory at ~25% opacity, dotted; box fills none
- **Type:** Manrope (title, closing quote) · Space Grotesk (section and panel headings, markers) · IBM Plex Sans (body, tables, tags) · Spline Sans Mono (all stats).
- **Layout option:** three horizontal bands. Top: the two stories side by side + one hero stat. Middle: stat grid (each tile with a mini bar: amber = focus group, grey = comparison) + an access-vs-permission table. Bottom: perspective segment and connection-to-firm segment, clearly labelled.
- **Heading underlines:** short amber underline under the key phrase only, measured to the text width in the chosen font.

---

## Style C: Editorial (The Ken / Investigative Tech)


---

### C1. Visual Identity & Tone

- **Audience:** Product leaders, case competition judges, tech founders, investigative readers.
- **Tone:** Sharp, analytical, evidence-backed, narrative-driven, visually engaging without being cartoonish.
- **Atmosphere:** Warm, tactile newspaper off-white (`#FDFBF7` or `#F8F6F0`) reminiscent of high-end business periodicals (*Financial Times*, *The Ken*).

---

### C2. Color Palette

```typescript
export const EDITORIAL_COLORS = {
  canvas: '#FDFBF7',          // Warm newspaper off-white
  canvasTinted: '#F8F6F0',    // Alternative paper shade
  textPrimary: '#1A1A1A',     // Deep editorial charcoal
  textSecondary: '#4A4A4A',   // Medium charcoal
  accentCrimson: '#E5252A',   // Signature editorial red
  cardBg: '#FFFFFF',          // Clean white surface
  cardBorder: '#E2D9CC',      // Warm paper-toned hairline border
  pillBg: '#E5252A',          // Solid crimson tag background
  pillText: '#FFFFFF',        // Pure white on crimson
  accentMint: '#F0FDF4',      // Soft green success/intake background
  accentRose: '#FEF2F2',      // Soft red exception/break background
  accentBeige: '#FBF9F5',     // Soft muted card background
};
```

Figma 0–1 Color Math:
- Canvas `#FDFBF7`: `{ r: 0.992, g: 0.984, b: 0.969 }`
- Crimson `#E5252A`: `{ r: 0.898, g: 0.145, b: 0.165 }`
- Charcoal `#1A1A1A`: `{ r: 0.102, g: 0.102, b: 0.102 }`
- Border `#E2D9CC`: `{ r: 0.886, g: 0.851, b: 0.800 }`

---

### C3. Structural Layout Patterns

#### C3.A The Agent / Specialist Grid (Multi-Agent Workflow)
- **Grid:** 2 rows of 4 cards (8 stages total), each card `~300px` wide, `~200px` high.
- **Card Anatomy:**
  - Corner step index: `01 | COMMUNICATION AGENT` (in `JetBrains Mono` or `Inter Semi Bold`, colored `#E5252A`).
  - Small icon in top left (chat, shield, scale, document, checkmark).
  - Body explaining: Model used, role, input/output handoff, and confidence thresholds.
  - Color-coded borders: Thin green border for intake/closure, thin red/gray border for middle review agents.

#### C3.B The 8-Stage Decision Timeline ("One Claim, Eight Decisions")
- Horizontal progression track (`y: 180` to `240`):
  - Numbered red circles (`18px × 18px`) connected by a horizontal connector line.
  - Step card above/below each point (`Incident Captured`, `Case Created`, `Facts Extracted`, `Policy Tested`, `Signals Assessed`, `Settlement Assembled`, `Money Reconciled`, `Case Resolved`).
- Followed by 3 category blocks below:
  - `WHAT MOVES THROUGH THE SYSTEM` (Evidence, Claim State, Decision Trace).
  - `WHEN THE CASE LEAVES THE AI` (Voice, Payments, Logistics).
  - `THE HANDOFF` (Agent completes -> Supervisor routes -> Case ends).
  - Accent Takeaway Box: Crimson solid block with bold quote: *"The intelligence is not in one answer. It is in how evidence accumulates across the claim."*

#### C3.C The "With vs. Without" Transformation Table
- 3-column table comparing moments:
  - Column 1: `MOMENT` (Filing, Understanding cover, Evidence, Settlement, Exceptions).
  - Column 2: `WITHOUT PRODUCT` (Pain points, delays, fragmented docs).
  - Column 3: `WITH PRODUCT` (Instant structure, automated checks, verified handoffs).
  - Right-hand side panel: 3 cards showing `WHAT THIS CHANGES` (For Claimant, For Insurer, For System).
  - Bottom Big Number Row: `8/8 Stages carried`, `100% Traceable`, `< 0.5 Confidence trigger`.

#### C3.D The Dashed Wireframe Principle Cards
- 3 cards at the bottom with dashed borders (`dashPattern: [4, 4]`, stroke `#E5252A` or `#E2D9CC`).
- Headings: `HUB / ORCHESTRATION`, `GOVERNANCE / AUTONOMY`, `THE DESIGN PRINCIPLE`.
- Gives an architectural, blueprint-like credibility to system design slides.

#### C3.E The Editorial Cover & Outro Slides
- **Background:** Collage / torn paper edge textures.
- **Typography:**
  - Theme Headline: Arched / curved 3D retro collegiate serif (e.g. *"THE GREAT REWIRING"* or *"CLAIM CLOSED"*).
  - Product Name: Massive brutalist sans-serif (*"HAQ"*).
  - Mission Statement: Punchy all-caps subtitle (*"BECAUSE SMALL CLAIMS DESERVE A FAIR FIGHT"*).
  - Team Box: Clean rounded hairline card with names.

---

### C4. Key Rules & Anti-Patterns
- **Do:** Use solid red pill labels (`WHAT CLAIMANTS TOLD US`, `WHERE IT LANDED`, `WHAT COULD KILL IT`) to create immediate visual anchors.
- **Do:** Frame takeaways as memorable philosophical maxims in quotation marks at the bottom of the slide.
- **Don't:** Use random neon colors (lime, purple, cyan); keep strictly to the newspaper palette: warm paper, crimson red, charcoal, subtle mint/rose status tints.

---

## Style D: Dark Product Deck (Startup Pitch)

Use for startup decks, especially when a website carries the same deck.

- **Canvas:** warm moss-graphite `#1A1C18`, never pure black. Cards `#23261F` with an 8% white hairline.
- **Palette:** off-white `#ECEAE2` headings, light warm grey body, one soft jade accent `#8BD7AA`. No blue, orange, amber, lime or purple.
- **Type:** the product's web fonts (for example Geist + Geist Mono) so deck and site match. Titles 42px, body 16–21px.
- **Titles:** one line that states the problem, second half in grey. Jade keyword highlights that tell the story on their own.
- **Logo:** big lockup on the cover (64px mark, 44px wordmark); mark + wordmark top-right on every other slide; page number bottom-right.
- **Exhibits:** real product mock-ups in darker panels (app window, phone); charts in off-white and greys with jade only on the figure that matters.
- **Texture:** low-opacity geometric shapes spread across the slide. No squiggles, no glows.
- **Shared Mix invariants still apply** except the three-panel story arc: a pitch flows slide by slide (problem → how it works → use cases → why now → proof and plan → next).
