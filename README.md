# Ayushya Design Repository
> My personal design system for AI agents (Claude, Antigravity, Cursor, Gemini). It records **what I like**, learned from real projects and reviewer feedback, so any agent can build in my style without being told twice.
> Four parts: **[`decks/`](decks/)** for presentation decks, one-slide applications and explainer videos, **[`reports/`](reports/)** for A4 reports and the decks that pitch them, **[`sheets/`](sheets/)** for spreadsheets, and **[`website/`](website/)** for websites and landing pages. One shared taste profile sits above all four.
> **New here? Read the [guide](GUIDE.md):** what this repo is, my taste in plain words, and what you can use it for.

---

## 📂 Structure

```
Ayushya-Design-Repository/
├── README.md                         # This file
├── GUIDE.md                          # Plain-language overview: the repo, my taste, what to use it for
├── taste-profile.md                  # READ FIRST: my likes, dislikes, working preferences (all media)
├── copy-and-data-integrity.md        # Human-sounding copy, punctuation, stat accuracy (all media)
│
├── decks/                            # Decks, one-slide applications, explainer videos
│   ├── SKILL.md                      # Agent skill: decks
│   ├── DECK_DESIGN_SYSTEM_PROMPT.md  # Copy-paste master prompt for a fresh agent
│   ├── references/
│   │   ├── professional-mode.md      # MBB blueprint + my overrides
│   │   ├── mix-mode.md               # Client-Brand Story, Dark Data Story, Editorial, Dark Product Deck
│   │   ├── funky-poppy-mode.md       # Poppy Brutalism + my overrides
│   │   ├── typography-and-fonts.md   # Font matrix, proven pairings
│   │   ├── figma-mcp-guide.md        # use_figma recipes
│   │   ├── one-slider-styles.md      # 8 one-page breakdown styles: Maximalism, Dark Deck, Swiss, Case File, Bento, Spec Sheet, Blueprint, Topographic
│   │   ├── one-slider-recipes.md     # use_figma helpers, signature moves, real-logo pipeline, web export
│   │   └── explainer-video.md        # Animated explainers: presenter, voice, music, pipeline
│   ├── case-studies/
│   │   ├── dalberg-one-slide.md      # Mix A/B: consulting application one-slider
│   │   ├── consulting-proposal-deck.md # Client proposal + MOU, final alignment check
│   │   ├── resumes-and-cover-letters.md # Role-tailored resumes with matching cover letters
│   │   ├── two-slide-case-deck.md    # Two-slide case competition deck: tokens, layout, patterns
│   │   ├── conquest-partner-proposals.md # Conquest partner proposals: cover formula, slide patterns
│   │   └── product-teardowns.md      # 6 company teardowns + 2 VC thesis pages: workflow and lessons
│   └── video/
│       ├── mix.mjs                   # Frames + voice + ducked music → MP4 (ffmpeg)
│       └── music.mjs                 # Original background track, synthesised
│
├── reports/                          # A4 / Letter reports and their matching pitch decks
│   ├── SKILL.md                      # Agent skill: reports, page rules, report-to-deck
│   ├── references/
│   │   ├── report-anatomy.md         # Equity report sections, CFA weights, exhibit conventions
│   │   ├── report-styles.md          # 7 styles with full tokens: Professional, Swiss, Heritage, Neorealism, Maximalism, Wall Street, Dalal Street
│   │   └── report-to-deck.md         # Carrying a report style into a 16:9 deck
│   └── case-studies/
│       └── dabur-equity-report.md    # 7 report options + 3 decks, Dabur India
│
├── sheets/                           # Spreadsheets: appendices, calculations, source lists
│   ├── SKILL.md                      # Agent skill: plain working spreadsheets
│   └── working-sheet-template.xlsx   # Template with sample data
│
└── website/                          # Websites and landing pages
    ├── SKILL.md                      # Agent skill: websites
    ├── references/
    │   ├── web-design.md             # House style: palette, type, layout, components, a11y, checklist
    │   ├── motion.md                 # Intro, logo, reveals, auto-cycle; Lenis, GSAP, Three.js, particle logo
    │   ├── components.md             # Borrowing from React Bits / Kokonut UI, contact card, navbar CTA
    │   ├── mobile-and-qa.md          # Mobile rules + headless Chrome audit
    │   └── ship-and-secure.md        # Vercel hosting, security headers, admin text editor
    ├── case-studies/
    │   └── portfolio-website.md      # Trading cards × superheroes personal site
    └── snippets/                     # Code to copy: headless Chrome mobile audit
```

---

## 📌 Start Here

1. **[taste-profile.md](taste-profile.md)**: my likes, dislikes and working preferences. Overrides everything else.
2. **[copy-and-data-integrity.md](copy-and-data-integrity.md)**: how copy should sound and how numbers must be handled.
3. Then **[decks/SKILL.md](decks/SKILL.md)**, **[reports/SKILL.md](reports/SKILL.md)**, **[sheets/SKILL.md](sheets/SKILL.md)** or **[website/SKILL.md](website/SKILL.md)**.

---

## 🎨 Decks: The 3 Buckets

| Bucket | Visual Identity & Tone | Use For | Canonical References |
|---|---|---|---|
| **Professional (MBB / Corporate)** | Standalone analytical read-aheads, complete-sentence Action Titles, Lead-In Callouts, 2–4 column MECE cards, hairline dividers, Harvey balls, explicit sources. Light slate canvas and midnight navy, or the client's own brand colours. | C-suite reviews, MBB strategy decks, investment pitches, formal case competitions. | [160+ Public McKinsey Decks](https://slideworks.io/resources/47-real-mckinsey-presentations) · [Figma Draft 1](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2) |
| **Mix (Professional × Funky)** | Consulting-grade evidence with personality. **A. Client-Brand Story:** client palette, three story panels, dotted boxes, hero stat, grouped bar chart, news logo cards, outline icons, real quote. **B. Dark Data Story:** charcoal-teal gradient, ivory text, amber stats. **C. Editorial (The Ken):** newspaper off-white, crimson accents. **D. Dark Product Deck:** moss-graphite (not black), off-white text, one jade accent, logo on every slide. | One-slide applications, consulting pitches, case competitions, startup pitch decks. | [Dalberg one-slider](decks/case-studies/dalberg-one-slide.md) · [Two-slide case deck](decks/case-studies/two-slide-case-deck.md) · [Conquest proposals](decks/case-studies/conquest-partner-proposals.md) · HAQ deck · [Figma Draft 2](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207) |
| **Funky (Poppy Brutalism)** | Tinted canvases, hyper-saturated solid cards (Lime, Cyan, Tangerine, Coral, Lavender), pure black text, 45–65% opacity art splatters, bold lead-ins before colons. | Youth festivals, creative agencies, cultural showcases, high-energy startup pitches. | [Figma Draft 3](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1) |

**Explainer videos** sit with decks: an animated story with a logo-headed stick-figure presenter, a human-sounding voice, original ducked music and captions. Never a slideshow. See [decks/references/explainer-video.md](decks/references/explainer-video.md).

**One-page breakdowns** (company teardowns, VC thesis pages) use one shared skeleton under eight skins: **Maximalism** (Zepto), **Dark Product Deck** (CRED), **Swiss Grid on Newsprint** (Rapido), **Neorealism Case File** (BluSmart), **Bento Grid** (Sarvam AI), **Packaging Spec Sheet** (boAt), **Blueprint** (Elevation Capital), **Topographic Field Map** (Peak XV). Let the subject's name suggest the metaphor, always import the real current logo, and never repeat a style in a set. See [decks/references/one-slider-styles.md](decks/references/one-slider-styles.md).

## 📄 Reports: A4 Pages and Their Decks

| Style | Size | Identity | Deck version |
|---|---|---|---|
| **Design Repo (Professional)** | A4 | Slate canvas, navy, dotted boxes, one green block | |
| **Swiss Grid** | A4 | White, black rules, giant red section numbers | ✅ |
| **Heritage Editorial** | A4 | Cream, brand green + turmeric, serif, arched cover photo | ✅ |
| **Neorealism (Documentary)** | A4 | Full-bleed B&W photo, film strip, typewriter, red stamp | |
| **Maximalism** | A4 | Colour band per page, shadowed cards, Anton, stickers | |
| **Wall Street** | US Letter | Navy bar, gold rule, serif, rating tables on the cover | ✅ |
| **Dalal Street Broker** | A4 | Indian broker format: red bar, grey title tabs, red band cover | |

Every page pairs charts with text (never a page of only charts), carries an action title, numbered exhibits with sources, and both logos (institution + subject company). See [reports/SKILL.md](reports/SKILL.md) and the [Dabur case study](reports/case-studies/dabur-equity-report.md).

## 📊 Sheets: Plain Working Spreadsheets

Calibri, light grey headers, thin black borders, gridlines on, short label titles. Yellow marks our own estimates and blue marks sourced inputs. No dark header bars, headline titles or pastel bands: those looked AI-made. See [sheets/SKILL.md](sheets/SKILL.md) and the [template](sheets/working-sheet-template.xlsx).

## 🌐 Websites: The House Style

| Area | What I like | Spec |
|---|---|---|
| **Look** | Neutral page, ink text, **one** accent used for meaning. Left-aligned hero with a real, working product window. Sentence case, Geist + Geist Mono, soft neutral shadows. No glows, no italic serif accents, no uppercase labels, no AI blue / purple / blue-and-orange. | [web-design.md](website/references/web-design.md) |
| **Motion** | Brand intro on every link (white page, logo animates, the mark slides right, the site loads in). Animated hero logo. Reveals that play once. Clickable charts auto-cycle until touched. On a flagship page: Lenis smooth scroll, GSAP ScrollTrigger scenes, a pinned Three.js moment, a big playable particle logo. All off under reduced motion. | [motion.md](website/references/motion.md) |
| **Components** | Borrowed from React Bits and Kokonut UI, rebuilt on my tokens with no glow: dot grid, rotating text, magnet buttons, marquee, slide to confirm, section rail, copy button. A contact card on every product site. The top-right button opens the thing you can try. | [components.md](website/references/components.md) |
| **Mobile** | Works as well as desktop: no sideways scroll at 360–768px, 44px tap targets, menu outside the blurred header, no swipe-back on sideways drags. Checked with a headless Chrome audit and screenshots, not assumed. | [mobile-and-qa.md](website/references/mobile-and-qa.md) |
| **Shipping** | Vercel, strict security headers on every route, a security review before sharing, old links redirected, a password-protected `/admin` to edit text live, a table of live links handed back. | [ship-and-secure.md](website/references/ship-and-secure.md) |
| **Worked examples** | [portfolio](https://ayushya-personal-website.vercel.app) | [portfolio-website.md](website/case-studies/portfolio-website.md) |

---

## ✅ What I Like (Short Version, All Media)

- Story before solution when the brief asks for perspective.
- Panels read left to right, each top to bottom. No arrows, no numbered column badges.
- Dotted outline boxes on slides, not tinted boxes.
- Info-dense but aligned on one grid.
- Every stat compared to something, sourced, never repeated. Unsourced numbers get cut, on slides, websites and videos.
- Visible, consistent outline icons. One emphasised word in the accent colour.
- Big, problem-stating title. Title Case headings on slides, sentence case on websites.
- Dark means dark grey or moss, never pure black, and never the AI blue + orange palette.
- The logo is prominent: big on the cover and hero, on every slide, animated on the site, the presenter's head in the video.
- Things that can be clicked look clickable. Mobile works as well as desktop.
- Existing ideas are credited as precedents, never passed off as ours.
- Client brand colours and typeface when designing for a firm.
- Iterate as `Option N`; never overwrite the original. Once a final is picked, delete the losers.
- Text-heavy slides become visuals, and no page or slide is only charts: every chart sits beside text. Before there is data, talk vision, not numbers.
- Core content is all visible at once; cards look uniform; no "new" ribbons or countdowns.
- No pointer gimmicks (scroll progress bars, click sparks). Admin tools stay calm and minimal.
- Figma canvas background is `#1E1E1E`.

## 🚨 Mandatory Ban on "AI Tells"

- ❌ **NO AI Blue (`#2563EB`, `#3B82F6`), generic purple gradients, or blue + orange pairings.**
- ❌ **NO top decorative coloured lines or gradient border strips.**
- ❌ **NO AI sparkle badges, `✨ AI Insights`, or floating capsule pill tags.**
- ❌ **NO glassmorphism or glowing blur blobs.**
- ❌ **NO italic serif "accent words" or uppercase letter-spaced labels on websites.**
- ❌ **NO em dashes (`—`) or double slashes (`//`) in copy.**
- ❌ **NO fabricated or unsourced metrics, paraphrased headlines or invented quotes.**
- ❌ **NO robotic text-to-speech voices.**

---

## 🚀 How to Use with an AI Assistant

### As Skills (Claude Code / Antigravity)
Copy or symlink `decks/` and `website/` into your skills directory (`~/.claude/skills/ayushya-decks`, `~/.claude/skills/ayushya-websites`), keeping this repo's root files next to them, or just point the agent at this repo.

### In Any AI Tool
- **Deck:** give it `taste-profile.md` and `decks/SKILL.md` (or `decks/DECK_DESIGN_SYSTEM_PROMPT.md`), then: *"Design this using my design system in **[Professional | Mix | Funky]** mode. Follow my taste profile. Zero AI tells."*
- **Report:** give it `taste-profile.md` and `reports/SKILL.md`, then: *"Lay out this report in **[style]** from my report styles, A4, with a matching deck."*
- **Spreadsheet:** give it `taste-profile.md`, `sheets/SKILL.md` and the template, then: *"Lay out this sheet in my working-sheet style."*
- **Website:** give it `taste-profile.md`, `website/SKILL.md` and `website/snippets/`, then: *"Build this site in my house style. Run the mobile audit and a security review before you say it's done."*

---

## 🔗 Live References

- **McKinsey & MBB Corpus:** [Slideworks 160+ Real McKinsey Presentations](https://slideworks.io/resources/47-real-mckinsey-presentations)
- **Draft 1 (Professional / MBB Strategy):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2)
- **Draft 2 (Mix / High-Energy Proposals):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207)
- **Draft 3 (Funky / Poppy Brutalism):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1)
- **Dalberg One-Slider (Mix A + B):** [Figma File](https://www.figma.com/design/1p4O9Xtf2EhLWWKN5dXefx)
- **Dabur Equity Report (7 report styles + 3 decks):** [Figma File](https://www.figma.com/design/pKjsXoeiaaXUxvYwBvIThs)
- **Personal Portfolio:** [ayushya-personal-website.vercel.app](https://ayushya-personal-website.vercel.app)
- **The Ken / HAQ Deck:** Editorial case competition presentation with multi-agent workflow architecture.
- **Web sources this style builds on:** [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) · [taste-skill](https://github.com/Leonxlnx/taste-skill) · [unslop](https://github.com/heydamir/unslop) · [React Bits](https://reactbits.dev/) · [Kokonut UI](https://kokonutui.com/)
