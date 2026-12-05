# Reports Skill: A4 Reports and Their Matching Decks
> How I want long-form documents (equity research, sector notes, case-competition reports, white papers) designed in Figma, and how a report's style carries over into a 16:9 pitch deck. Read [`../taste-profile.md`](../taste-profile.md) and [`../copy-and-data-integrity.md`](../copy-and-data-integrity.md) first.

---

## 1. When to Use This Skill

| Ask | Use |
|---|---|
| A multi-page document meant to be read or printed (A4, US Letter) | This skill |
| A deck that pitches a report (stock pitch, case-competition presentation) | This skill §6, then [`../decks/SKILL.md`](../decks/SKILL.md) for slide rules |
| A one-page document (resume, cover letter, one-slider) | [`../decks/case-studies/resumes-and-cover-letters.md`](../decks/case-studies/resumes-and-cover-letters.md) |

## 2. Page Sizes

| Format | Points | Use |
|---|---|---|
| **A4 portrait** (default) | 595 × 842 | Indian and European reports, academic and student work |
| **US Letter portrait** | 612 × 792 | Only for a deliberate Wall Street / sell-side look |
| **Deck** | 1440 × 810 (built at 720 × 405 and scaled ×2) | The pitch deck that goes with a report |

Never mix sizes inside one option. Say on the canvas label which size an option uses.

## 3. Rules Every Report Page Follows

1. **No page is only charts or only tables.** Every chart row sits beside a text block ("What this shows", "Commentary", "Methodology"). A 6-chart grid is banned; a "Story in Charts" page is chart | text, alternating sides. This applies to decks too.
2. **Action title under every page title**: one sentence that states the page's takeaway, answer first.
3. **Every chart is a numbered Exhibit** with a claim title and a `Source: [ ]` line under it. Numbering runs in order across the report.
4. **Both logos on every page**: the author's institution (e.g. BITS Pilani crest) and the subject company (e.g. the Dabur tree). Big on the cover, small and paired in every header. Logos come from the web as official vectors (Wikimedia / Wikipedia SVG) and live as one Figma component each, so a swap updates every page.
5. **Disclaimer strip on every page** for academic work: "Academic Research | Not for Recommendation".
6. **The cover carries the answer**: rating, CMP, target price, upside, the thesis as one headline, author and institution.
7. **Page 1 after the cover is a summary page**: about the company, key highlights, thesis on the left (about 60%); rating block, stock data, a price-vs-index chart and a financial summary on the right (about 40%).
8. **Ticker codes and exchange IDs are filled in only when checked**, and flagged in the hand-back.
9. **Empty templates keep their shape**: bracketed hints (`[What Dabur does…]`), grey placeholder lines grouped as "Placeholder lines (delete)", chart silhouettes grouped as "Chart placeholder (replace)", image slots named "Image slot: … (drop image as fill)".
10. **Tables are full height.** Rows stretch to fill the box; no empty band under a short table.

## 4. Standard Structure (Equity Research)

The full anatomy, CFA weights and section order are in [`references/report-anatomy.md`](references/report-anatomy.md). The 21-page skeleton:

Cover · Investment Summary · Contents · Macro · Industry · Business · Quarterly Results · Management and Board · Shareholding and Governance · Financial Analysis · Projections · DuPont and Ratios · DCF · Relative Valuation · SWOT · PESTLE · Story in Charts · Risks and ESG · Peers and Analyst Coverage · Disclaimer · Back Cover.

## 5. The Seven Report Styles

Full tokens (colours, fonts, header, footer, cover) are in [`references/report-styles.md`](references/report-styles.md).

| # | Style | Size | One-line identity |
|---|---|---|---|
| 1 | **Design Repo (Professional)** | A4 | Slate canvas, navy ink, dotted boxes, one green block, breadcrumb header |
| 2 | **Swiss Grid** | A4 | White, black rules, giant red section numbers, Inter Black |
| 3 | **Heritage Editorial** | A4 | Cream paper, brand green + turmeric, Fraunces + EB Garamond, double rules, arched cover photo |
| 4 | **Neorealism (Documentary)** | A4 | Newsprint, full-bleed B&W photo with film-strip edge, typewriter text, red stamp |
| 5 | **Maximalism** | A4 | Colour band per page, layered cards with hard black shadows, Anton, stickers |
| 6 | **Wall Street** | US Letter | Navy bar, gold rule, Source Serif + IBM Plex, rating and estimates tables on the cover |
| 7 | **Dalal Street Broker** | A4 | Indian broker format: red section bar, grey title tabs, red left-band cover |

**Default picks:** Heritage Editorial when the subject company has a story to lean on, Swiss Grid for clarity, Wall Street when the audience is finance. Dalal Street Broker when the reader expects the Indian broker format.

## 6. Turning a Report Style into a Deck

See [`references/report-to-deck.md`](references/report-to-deck.md). In short: keep the report's palette, fonts, header and logo pairing; move from portrait columns to a 3-column landscape row; cut 21 pages to 15 slides; every slide is chart + text, never only charts.

## 7. How to Build It in Figma

- One Figma file, one page per style option (`Option N · Name`), all options sharing the same page structure, plus a `00 · Read Me + Assets` page holding the logo components and a Read Me frame.
- Build with a shared builder script stored in the file (a hidden, locked text node run through the AsyncFunction constructor), so each style is just a THEME object: colours, fonts, box style, `header()`, `footer()`, `cover()`, optional `back()`. Re-running a theme rebuilds that page, so changes to structure reach every style at once.
- Screenshot a cover, the summary page and one content page of every option before handing back.
- Canvas background `#1E1E1E`. Frames 7 per row, labelled with a white description above.
- Worked example: [`case-studies/dabur-equity-report.md`](case-studies/dabur-equity-report.md).
