# Design System: Decks & Websites
> My personal design system for AI agents (Claude, Antigravity, Cursor, Gemini). It records **what I like**, learned from real projects and reviewer feedback, for two things I make a lot of: **presentation decks** and **websites**.
> Decks: three buckets, **Professional (MBB)**, **Mix (Professional × Funky)** and **Funky (Poppy Brutalism)**, built with the Figma MCP (`use_figma`) or code. Websites: one house style, built with React + Tailwind and shipped on Vercel.

---

## 📌 Start Here

1. **[references/taste-profile.md](references/taste-profile.md)**: my likes, dislikes and working preferences. Overrides everything else.
2. **[references/copy-and-data-integrity.md](references/copy-and-data-integrity.md)**: how copy should sound and how numbers must be handled.
3. Then either the deck mode file for your bucket, or **[references/web/web-design.md](references/web/web-design.md)** for a website.

---

## 🎨 Decks: The 3 Buckets

| Bucket | Visual Identity & Tone | Use For | Canonical References |
|---|---|---|---|
| **Professional (MBB / Corporate)** | Standalone analytical read-aheads, complete-sentence Action Titles, Lead-In Callouts, 2–4 column MECE cards, hairline dividers, Harvey balls, explicit sources. Light slate canvas and midnight navy, or the client's own brand colours. | C-suite reviews, MBB strategy decks, investment pitches, formal case competitions. | [160+ Public McKinsey Decks](https://slideworks.io/resources/47-real-mckinsey-presentations) · [Figma Draft 1](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2) |
| **Mix (Professional × Funky)** | Consulting-grade evidence with personality. **A. Client-Brand Story:** client palette, three story panels, dotted boxes, hero stat, grouped bar chart, news logo cards, outline icons, real quote. **B. Dark Data Story:** charcoal-teal gradient, ivory text, amber stats. **C. Editorial (The Ken):** newspaper off-white, crimson accents. **D. Dark Product Deck:** moss-graphite (not black), off-white text, one jade accent, logo on every slide. | One-slide applications, consulting pitches, case competitions, my own startup pitch decks. | [Dalberg one-slider](references/case-studies/dalberg-one-slide.md) · [Optimaa pitch deck](references/case-studies/optimaa-pitch-deck.md) · HAQ deck · [Figma Draft 2](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207) |
| **Funky (Poppy Brutalism)** | Tinted canvases, hyper-saturated solid cards (Lime, Cyan, Tangerine, Coral, Lavender), pure black text, 45–65% opacity art splatters, bold lead-ins before colons. | Youth festivals, creative agencies, cultural showcases, high-energy startup pitches. | [Figma Draft 3](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1) |

## 🌐 Websites: The House Style

| Area | What I like | Spec |
|---|---|---|
| **Look** | Neutral page, ink text, **one** accent used for meaning (Optimaa: emerald). Left-aligned hero with a real, working product mock-up. Sentence case, Geist + Geist Mono, soft neutral shadows. No glows, no italic serif accents, no uppercase labels, no AI blue / purple / blue-and-orange. | [web/web-design.md](references/web/web-design.md) |
| **Motion** | Brand intro on every link (white page, logo animates, the mark slides right, the site loads in). Animated hero logo. Scroll reveals that play once. Clickable charts auto-cycle with a pulsing halo until touched. All off under reduced motion. | [web/motion.md](references/web/motion.md) |
| **Mobile** | Works as well as desktop: no sideways scroll at 360–768px, 44px tap targets, menu outside the blurred header, swipeable deck viewer. Checked with a headless-Chrome audit, not assumed. | [web/mobile-and-qa.md](references/web/mobile-and-qa.md) |
| **Shipping** | Vercel, strict security headers on every route, old links redirected, a password-protected `/admin` to edit text live. | [web/ship-and-secure.md](references/web/ship-and-secure.md) |
| **Worked example** | [optimaa.vercel.app](https://optimaa.vercel.app) | [case-studies/optimaa-website.md](references/case-studies/optimaa-website.md) |

---

## ✅ What I Like (Short Version, Both Media)

- Story before solution when the brief asks for perspective.
- Panels read left to right, each top to bottom. No arrows, no numbered column badges.
- Dotted outline boxes on slides, not tinted boxes.
- Info-dense but aligned on one grid.
- Every stat compared to something, sourced, never repeated. Unsourced numbers get cut, on slides and on websites.
- Visible, consistent outline icons. One emphasised word in the accent colour.
- Big, problem-stating title. Title Case headings on slides, sentence case on websites.
- Dark means dark grey or moss, never pure black, and never the AI blue + orange palette.
- The logo is prominent: big on the cover and hero, on every slide, animated on the site.
- Things that can be clicked look clickable. Mobile works as well as desktop.
- Client brand colours and typeface when designing for a firm.
- Iterate as `Option N`; never overwrite the original. Once a final is picked, delete the losers.

## 🚨 Mandatory Ban on "AI Tells"

- ❌ **NO AI Blue (`#2563EB`, `#3B82F6`), generic purple gradients, or blue + orange pairings.**
- ❌ **NO top decorative coloured lines or gradient border strips.**
- ❌ **NO AI sparkle badges, `✨ AI Insights`, or floating capsule pill tags.**
- ❌ **NO glassmorphism or glowing blur blobs.**
- ❌ **NO italic serif "accent words" or uppercase letter-spaced labels on websites.**
- ❌ **NO em dashes (`—`) or double slashes (`//`) in copy.**
- ❌ **NO fabricated or unsourced metrics, paraphrased headlines or invented quotes.**
- ❌ **NO AI-sounding copy** (leverage, foster, holistic, seamless, delve…).

---

## 📂 Repository Structure

```
presentation-deck-design-system/
├── SKILL.md                          # Agent skill definition: decks, plus a router for website work
├── DECK_DESIGN_SYSTEM_PROMPT.md      # Copy-paste master prompt for a fresh agent (decks)
├── README.md                         # This file
├── references/
│   ├── taste-profile.md              # READ FIRST: my likes, dislikes, working preferences (decks + web)
│   ├── copy-and-data-integrity.md    # Human-sounding copy, punctuation, stat accuracy (decks + web)
│   ├── professional-mode.md          # Deck bucket: MBB blueprint + my overrides
│   ├── mix-mode.md                   # Deck bucket: Client-Brand Story, Dark Data Story, Editorial, Dark Product Deck
│   ├── funky-poppy-mode.md           # Deck bucket: Poppy Brutalism + my overrides
│   ├── typography-and-fonts.md       # Deck font matrix, proven pairings
│   ├── figma-mcp-guide.md            # use_figma recipes
│   ├── web/
│   │   ├── web-design.md             # Website house style: palette, type, layout, components, a11y, checklist
│   │   ├── motion.md                 # Intro, logo animation, reveals, auto-cycling charts
│   │   ├── mobile-and-qa.md          # Mobile rules + headless Chrome audit
│   │   └── ship-and-secure.md        # Vercel hosting, security headers, admin text editor
│   └── case-studies/
│       ├── dalberg-one-slide.md      # Mix A/B: consulting application one-slider
│       ├── optimaa-pitch-deck.md     # Mix D: dark startup pitch deck (Figma + site viewer)
│       └── optimaa-website.md        # Website: landing page, simulator, admin, mobile
└── snippets/
    └── web/
        ├── tokens-and-motion.css     # Tailwind v4 tokens, surfaces, keyframes
        ├── intro.html                # Pure-CSS brand intro overlay
        ├── motion.tsx                # AnimatedMark, AnimatedWord, CountUp, useScrollReveal, useAutoCycle, AutoToggle
        ├── vercel.json               # Security headers per route group
        ├── mobile-audit.mjs          # Headless Chrome (CDP) mobile overflow / tap-target audit
        └── admin-api/                # Vercel Functions + client script for the live text editor
```

---

## 🚀 How to Use with an AI Assistant

### As a Skill (Claude Code / Antigravity)
Place this repository in your skills directory (`~/.claude/skills/` or `.gemini/skills/`). The agent triggers it for slide design, deck review, and website design or redesign.

### In Any AI Tool
- **Deck:** give it `SKILL.md` (or `DECK_DESIGN_SYSTEM_PROMPT.md`) plus `references/taste-profile.md`, then: *"Design this using my design system in **[Professional | Mix | Funky]** mode. Follow my taste profile. Zero AI tells."*
- **Website:** give it `references/taste-profile.md`, `references/web/web-design.md` and `snippets/web/`, then: *"Build this site in my house style. Run the mobile audit before you say it's done."*

---

## 🔗 Live References

- **McKinsey & MBB Corpus:** [Slideworks 160+ Real McKinsey Presentations](https://slideworks.io/resources/47-real-mckinsey-presentations)
- **Draft 1 (Professional / MBB Strategy):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2)
- **Draft 2 (Mix / High-Energy Proposals):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207)
- **Draft 3 (Funky / Poppy Brutalism):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1)
- **Dalberg One-Slider (Mix A + B):** [Figma File](https://www.figma.com/design/1p4O9Xtf2EhLWWKN5dXefx)
- **Optimaa Pitch Deck (Mix D):** [Figma File](https://www.figma.com/design/fjaJYRgj6kCZJ7NZCsLbsh)
- **Optimaa Website:** [optimaa.vercel.app](https://optimaa.vercel.app) · [simulator](https://optimaa.vercel.app/simulator)
- **The Ken / HAQ Deck:** Editorial case competition presentation with multi-agent workflow architecture.
- **Web sources this style builds on:** [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) · [taste-skill](https://github.com/Leonxlnx/taste-skill) · [unslop](https://github.com/heydamir/unslop)
