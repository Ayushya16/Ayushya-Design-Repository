# Taste Profile: What I Like (Read This First)
> The owner's personal design preferences, learned from real feedback rounds. These rules apply to **everything**: decks in every mode (Professional, Mix, Funky), websites and explainer videos. They override generic defaults in the mode files when they conflict.
> Each rule notes where it came from so an agent can judge how firm it is.

---

## 1. The Ten Rules That Matter Most

1. **Story before solution.** When the brief asks for perspective, lead with what happened and how it shaped the thinking. A slide that is half solution reads as off-brief. *(Ex-Dalberg reviewer: "they care about how incidents shaped your opinion, not your solution.")*
2. **Read order is obvious without arrows.** Panels read left to right, each panel top to bottom. Micro (personal) → Macro (pattern at scale) → Application (what I did, why this firm). Never add arrows or numbered badges to force the order; the layout does it.
3. **Dotted outline boxes, not tinted boxes.** Containers are empty (no fill) with a dotted stroke (`dashPattern: [2, 4]`, 1px, accent or charcoal at ~60%). Tinted "hue" fills were rejected as looking cheap. One solid accent block per slide is allowed for the single most important takeaway.
4. **Dense but aligned.** More information is good, as long as every block sits on a shared grid: equal panel widths, aligned top edges, matching inner padding, no stray whitespace pockets. If a box has empty space at the bottom, fill it with a relevant line or shrink the box; never leave it.
5. **Every number has a comparison.** A stat is never alone: girls vs boys, state vs national, before vs after. Show it as a mini bar or grouped bar, with the source in small type on the tile itself.
6. **No stat appears twice.** Looping the same figure across tiles, captions and charts was called out. Find a different, relevant stat for variance.
7. **Real facts only.** Every stat, quote and headline must be verifiable. Headlines are quoted exactly, with outlet and date. If a figure cannot be confirmed, cut it.
8. **Icons are visible and consistent.** Small descriptive icons next to labels. One icon style per slide. Preferred: white circle, accent ring, accent glyph (outline style). Tiny or low-contrast icons get flagged.
9. **One emphasised word, not a highlighted sentence.** Pull a single word into the accent colour and semibold (e.g. "58% of women **can't** go alone…"). Prefer the framing that hits harder as long as it stays accurate (58% can't > 42% can).
10. **Never a replica.** When given an inspiration slide, take the structure ideas, then change the fonts, colours, layout and wording so it is clearly mine.

---

## 2. Likes

| Element | What works | Notes |
|---|---|---|
| **Title** | Big (≈38px), states the problem or thesis as a claim, Title Case. Subtitle ≈17px, one sentence. | Peer feedback: "the title should state the problem." Generic labels ("My Perspective") are rejected. |
| **Section headings** | Title Case, short, no number prefixes. | The owner retitled headings to Title Case by hand: treat that as the default. |
| **Containers** | Dotted outline boxes; one solid accent block for the key takeaway; one sand/light block for a reflection. | Avoid mixing more than three container styles on one slide. |
| **Charts** | One grouped bar chart with a legend, direct value labels, accent for the focus group and a darker neutral for the comparison. | Prefer one good chart over several decorative ones. |
| **Stat tiles** | Big number in accent, 1–2 line description, source label top-right in tiny caps. | Equal widths, same height, aligned baselines. |
| **Hero stat** | One very large number (e.g. "41%") with a short caption anchoring the middle panel. | Only one hero per slide. |
| **Icons** | Outline icons in a white circle with accent ring. Used beside list labels in two-column "where / who" lists. | Pale sections get fixed by stronger icons and a two-column layout. |
| **Illustrations** | Purposeful, story-carrying images (e.g. two women the same age, one traditional and sad, one in corporate clothes). | Decorative metaphors (a fork-in-the-road graphic) were kept, then cut when space got tight. Use one illustration max. |
| **Evidence** | News headline cards: outlet logo (cleanly imported, not redrawn), exact headline, date, hyperlink. Dotted card per headline. | Logos must be the real image asset at correct aspect ratio (FIT). |
| **Quotes** | A short quote from a relevant activist or public figure, attribution on its own line with event and year. | No em dash before the attribution. |
| **Links** | A small hyperlink to a one-page note for the solution detail. Keeps the slide on story while showing depth. | Check the link survives PDF/PPTX export. |
| **Client brand** | When designing for a specific firm, extract their real palette and typeface from their website HTML/CSS. | E.g. Dalberg: maroon `#881946`, sand `#F5D59A`, charcoal `#313131`, Funnel Display/Sans. |

---

## 3. Dislikes (Do Not Ship)

- Arrows between panels or flow arrows inside panels.
- Numbered column headings (`01`, `02`, `03` badges) on story slides.
- Heavy "defined boxes" with coloured header bars on every block.
- Tinted pastel fills on boxes when the slide is professional or mix mode.
- Pale, low-contrast sections (thin grey text, tiny icons, washed-out colours).
- Timelines that pull attention from the story ("How X could close the gap" roadmaps).
- Solution-heavy content when the ask is perspective.
- Repeated stats, paraphrased headlines, unattributed numbers.
- Em dashes (`—`) anywhere, including quote attributions. Use colons, commas or a new line.
- AI-sounding copy (see `copy-and-data-integrity.md`).
- Company names typed as text where a logo belongs. Use the official, current logo file from the company's own site (teardown pages, Dec 2026).
- Two-line titles on one-page breakdowns: they push every panel down and cause overflow. Keep the claim to one line.
- Arrow glyphs the chosen font lacks (e.g. `↗` in Funnel renders as tofu). Check glyph support before using symbols.

---

## 4. Working Preferences (How to Edit)

1. **Never touch the original.** Duplicate the frame and place the copy to the right (same y, x offset ≈ frame width + 200). Name it `Option N`. Each round of changes is a new option unless told to edit in place.
2. **Keep existing content when adding.** "Add X" means compact the layout to make room, not delete something else.
3. **Map feedback point by point.** When given reviewer feedback, treat it seriously: list each point, make a change for each, report which change answers which point.
4. **Verify visually.** Screenshot after every change. Check for overlaps, clipping, misaligned edges and text overflowing tiles (measure bottoms vs container bottoms).
5. **Flag what needs a human check.** AI-generated images, new wording put in the owner's mouth, and any stat not re-verified that day.
6. **Compare without changing when asked to compare.** "Look at this and compare" means a ranked list of what to borrow, not edits.

---

## 5. Mode Routing Using This Profile

| Situation | Mode | Why |
|---|---|---|
| Board / MBB-style analysis, case comp with a client problem | **Professional** | Action titles, MECE, sources. Still apply rules 3–9. |
| One-slide application, personal story + data, consulting firm with its own brand | **Mix** | Professional rigour + personal story, illustration, icons, dotted boxes. Canonical: `decks/case-studies/dalberg-one-slide.md`. |
| Startup pitch deck, especially one also shown on the website | **Mix · Style D** | Dark but not black, one jade accent, logo prominent. See `decks/references/mix-mode.md`, Style D. |
| Fest, creative pitch, youth audience | **Funky** | Saturated cards and energy. Still no em dashes, no fake data, aligned grid. |

---

## 6. Likes Added From Deck and Site Work

- **Dark means dark grey or moss, not black.** And never the AI-slop pairs: blue + orange, purple gradients, amber glows.
- **The logo is prominent.** Big on the cover and the hero, present on every slide, animated on the website.
- **Old versions go once a final is picked.** Iterate as `Option N` / `vN`, then delete the losers and rename the winner cleanly (`Name · 01`…).
- **Keyword highlights that tell the story when skimmed.**
- **The deck lives on the website too**, exported at 1440×810, and the two never drift.
- **Things that can be clicked must look clickable**: constant gentle motion until touched.
- **Mobile must work as well as desktop**, verified, not assumed.

## 7. Likes Added From Later Rounds

- **Fill empty space with something you can play with**, not decoration: the big particle logo that scatters under the cursor.
- **Scroll should tell the story.** Smooth scrolling and a pinned scene that turns noise into the logo were asked for by name (Lenis, GSAP ScrollTrigger, Three.js).
- **Mix component libraries, then make it one look.** React Bits + Kokonut UI pieces, rebuilt on my tokens. "A combination of everything", but it must look good in the end.
- **The main call to action is the thing you can try** (a live demo), not the thing you can read (the deck).
- **Give credit where it's due.** Something that already exists is a precedent, labelled as someone else's idea on the site, the deck and the video alike.
- **Videos are animated stories with a presenter, a human-sounding voice and music**, not slides with a fade. See [`decks/references/explainer-video.md`](decks/references/explainer-video.md).
- **Hand back a table of every live link** to check after a round of changes.

## 8. Where Each Medium Lives

| Medium | Start here |
|---|---|
| Decks (Figma or code), one-slide applications | [`decks/SKILL.md`](decks/SKILL.md) |
| Explainer and promo videos | [`decks/references/explainer-video.md`](decks/references/explainer-video.md) |
| A4 reports and their pitch decks | [`reports/SKILL.md`](reports/SKILL.md) |
| Spreadsheets | [`sheets/SKILL.md`](sheets/SKILL.md) |
| Websites and landing pages | [`website/SKILL.md`](website/SKILL.md) |

Sections 1 to 4 of this file (real data, human copy, no em dashes, verify visually, flag what needs a human check) apply to all of them.

## 9. Likes Added in December 2026

From decks, a consulting club proposal, role-tailored resumes and the portfolio.

- **An explicit ask beats a default.** "Never pure black" is the default, but a deck can be black when the owner asks for it.
- **Figma canvas background is `#1E1E1E`**, never the default `#E5E5E5`.
- **Text-heavy slides get turned into visuals**: lanes, ticks, short labels. "Too text-heavy… this is too bad."
- **The opposite is banned too: no page or slide of only charts or graphs.** Every chart row sits beside a text block. "i dont prefer a full slide of just graphs or just charts, make sure this balance stays."
- **The subject company's real logo sits next to my institution's logo** on the cover and every page of a report about that company.
- **Before there's data, talk vision.** Product claims lose their numbers; only checked, sourced market figures stay.
- **Background people and decoration stay quiet.** When asked to tone them down, reduce both opacity and area.
- **Scope is explicit.** "We set it up" vs "we give you the roadmap" is spelled out on the slide.
- **Names on the cover are enough personalisation**; pictures that don't fit get cut.
- **Spreadsheets look like working files, not slides.** Grey headers, borders, gridlines on, short label titles. A navy-header version got "this looks ai." See [`sheets/SKILL.md`](sheets/SKILL.md).
- **Two decks to copy from:** the [two-slide case deck](decks/case-studies/two-slide-case-deck.md) (white, client colours, dotted panels, one solid block) and the [Conquest proposals](decks/case-studies/conquest-partner-proposals.md) (off-white, one confident orange, split cover with the partner's logo).
- **Problems get crosses, not ticks.**
- **Everything visible at once** for core content. Clever reveals (fanned hands, carousels) are for play, not for the main facts.
- **Uniform cards.** No "new" ribbons, countdowns or "starting soon" lines. "Ew."
- **Easter eggs reveal on natural behaviour** (an invisible glass reveal on hover), and **every hint must actually point at its answer**.
- **No pointer gimmicks**: no scroll progress bars, no click sparks.
- **Navigation keeps only the essentials**; the rest goes in a dropdown. A long homepage gets split into a short story plus an /explore page.
- **Internal tools (admin) are minimal and calm**, with no animation, but they still need hierarchy and polish.
- **Serious things stay serious**: serious work gets no joke treatment on the playful portfolio.
- **Documents stay one page** with the same logo, equal-length bullets and the same bullet count per section. See [`decks/case-studies/resumes-and-cover-letters.md`](decks/case-studies/resumes-and-cover-letters.md).
