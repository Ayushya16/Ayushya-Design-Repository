# Presentation Deck Design System & Agent Skill
> My personal, production-grade design system for AI agents (Claude, Antigravity, Cursor, Gemini) that build presentation decks and one-slide visuals. It records **what I like**, learned from real projects and reviewer feedback, across three buckets: **Professional (MBB)**, **Mix (Professional × Funky)** and **Funky (Poppy Brutalism)**.
> Built for agents using the Figma MCP / Plugin API (`use_figma`) or code-first SVG/HTML slides.

---

## 📌 Start Here

1. **[references/taste-profile.md](references/taste-profile.md)**: my likes, dislikes and working preferences. Overrides everything else.
2. **[references/copy-and-data-integrity.md](references/copy-and-data-integrity.md)**: how copy should sound and how numbers must be handled.
3. The mode file for the bucket you're designing in.

---

## 🎨 The 3 Buckets

| Bucket | Visual Identity & Tone | Use For | Canonical References |
|---|---|---|---|
| **Professional (MBB / Corporate)** | Standalone analytical read-aheads, complete-sentence Action Titles, Lead-In Callouts, 2–4 column MECE cards, hairline dividers, Harvey balls, explicit sources. Light slate canvas and midnight navy, or the client's own brand colours. | C-suite reviews, MBB strategy decks, investment pitches, formal case competitions. | [160+ Public McKinsey Decks](https://slideworks.io/resources/47-real-mckinsey-presentations) · [Figma Draft 1](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2) |
| **Mix (Professional × Funky)** | Consulting-grade evidence with personality. **A. Client-Brand Story:** client palette, three story panels (micro → macro → application), dotted boxes, hero stat, grouped bar chart, news logo cards, outline icons, one illustration, real quote. **B. Dark Data Story:** charcoal-teal gradient, ivory text, amber stats. **C. Editorial (The Ken):** newspaper off-white, crimson accents. | One-slide applications, consulting/development pitches, case competitions, narrative product decks. | [Dalberg one-slider case study](references/case-studies/dalberg-one-slide.md) · [Figma Options 6–9](https://www.figma.com/design/1p4O9Xtf2EhLWWKN5dXefx) · HAQ deck · [Figma Draft 2](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207) |
| **Funky (Poppy Brutalism)** | Tinted canvases, hyper-saturated solid cards (Lime, Cyan, Tangerine, Coral, Lavender), pure black text, 45–65% opacity art splatters, bold lead-ins before colons. | Youth festivals, creative agencies, cultural showcases, high-energy startup pitches. | [Figma Draft 3](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1) |

---

## ✅ What I Like (Short Version)

- Story before solution when the brief asks for perspective.
- Panels read left to right, each top to bottom. No arrows, no numbered column badges.
- Dotted outline boxes, not tinted boxes.
- Info-dense but aligned on one grid.
- Every stat compared to something, sourced on the slide, never repeated.
- Visible, consistent outline icons. One emphasised word in the accent colour.
- Big, problem-stating title. Title Case headings.
- Real headlines with clean logos; real quotes with attribution.
- Client brand colours and typeface when designing for a firm.
- Duplicate and iterate (`Option N`); never overwrite the original.

## 🚨 Mandatory Ban on "AI Tells"

- ❌ **NO AI Blue (`#2563EB`, `#3B82F6`) or generic purple gradients.**
- ❌ **NO Top decorative colored lines or gradient border strips.**
- ❌ **NO AI sparkle badges, `✨ AI Insights`, or floating capsule pill tags.**
- ❌ **NO Glassmorphism or generic glowing blur blobs.**
- ❌ **NO em dashes (`—`) or double slashes (`//`) in copy.**
- ❌ **NO fabricated or unsourced metrics, paraphrased headlines or invented quotes.**
- ❌ **NO AI-sounding copy** (leverage, foster, holistic, seamless, delve…).

---

## 📂 Repository Structure

```
presentation-deck-design-system/
├── SKILL.md                          # Agent skill definition (YAML frontmatter + system rules)
├── DECK_DESIGN_SYSTEM_PROMPT.md      # Copy-paste master prompt for a fresh agent
├── README.md                         # Overview & quickstart
└── references/
    ├── taste-profile.md              # READ FIRST: my likes, dislikes, working preferences
    ├── copy-and-data-integrity.md    # Human-sounding copy, punctuation, stat accuracy
    ├── professional-mode.md          # MBB blueprint: Pyramid Principle, Action Titles, 20 archetypes + my overrides
    ├── mix-mode.md                   # Mix bucket: Client-Brand Story, Dark Data Story, Editorial (The Ken)
    ├── funky-poppy-mode.md           # Poppy Brutalism blueprint + my overrides
    ├── typography-and-fonts.md       # Font matrix, proven pairings
    ├── figma-mcp-guide.md            # use_figma recipes: dotted boxes, emphasis, links, icons, logo import
    └── case-studies/
        └── dalberg-one-slide.md      # Canonical Mix build: consulting application one-slider
```

---

## 🚀 How to Use with an AI Assistant

### As a Skill (Claude Code / Antigravity)
Place this repository in your skills directory (`~/.claude/skills/` or `.gemini/skills/`). The agent triggers it whenever slide design or deck review is requested.

### In Any AI Tool
Give it `SKILL.md` (or `DECK_DESIGN_SYSTEM_PROMPT.md`) plus `references/taste-profile.md`, then:
> *"Design this using the **presentation-deck-design-system** in **[Professional | Mix | Funky]** mode. Follow my taste profile. Zero AI tells."*

---

## 🔗 Live Reference Decks & Resources

- **McKinsey & MBB Corpus:** [Slideworks 160+ Real McKinsey Presentations](https://slideworks.io/resources/47-real-mckinsey-presentations)
- **Draft 1 (Professional / MBB Strategy):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=3-2)
- **Draft 2 (Mix / High-Energy Proposals):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=2-207)
- **Draft 3 (Funky / Poppy Brutalism):** [Figma File](https://figma.com/design/u8OBskjwy3EWUDawNM68Ja/Untitled?node-id=0-1)
- **Dalberg One-Slider (Mix / Client-Brand Story + Dark Data Story):** [Figma File](https://www.figma.com/design/1p4O9Xtf2EhLWWKN5dXefx)
- **The Ken / HAQ Deck:** Editorial case competition presentation with multi-agent workflow architecture.
