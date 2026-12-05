# Case Study: Dabur India Equity Research Report (Template)
> An empty, fully structured equity research report on Dabur India Ltd for Rishi Agarwal (BITS Pilani): 7 report styles and 3 matching pitch decks in one Figma file. Content is left for the author to fill.

- **Figma:** [Dabur India · Equity Research Report · Rishi Agarwal (Design Options)](https://www.figma.com/design/pKjsXoeiaaXUxvYwBvIThs)

---

## 1. The Brief, in Order

1. Research how equity reports are made (web + my design repo).
2. Use an academic Delhivery report as the base format.
3. Make a Figma file of style options: one in my repo style, two of Claude's choice, Neorealism, Maximalism, Wall Street, and two more relevant ones. A4-type sizes. Cover pages, BITS logo, empty content with spots for graphs and images.
4. Feedback: **no page of only charts or graphs**; add the company's real logo.
5. Make deck versions of the three favourite styles, and record all of it here.

## 2. What Was Built

| Page | Contents |
|---|---|
| 00 · Read Me + Assets | BITS crest and Dabur logo components, Read Me frame, hidden builder script |
| Option 1 to 7 | 21 report pages each (styles in [`../references/report-styles.md`](../references/report-styles.md)) |
| Deck A · Heritage Editorial | 15 slides, 1440 × 810 |
| Deck B · Swiss Grid | 15 slides, 1440 × 810 |
| Deck C · Wall Street | 15 slides, 1440 × 810 |

## 3. Decisions Worth Reusing

- **Neorealism** was read as documentary realism (film photography, typewriter captions), not neo-brutalism. Say the interpretation on the canvas label so it can be redirected.
- **The company-relevant style** (Heritage Editorial, from Dabur's 1884 Ayurveda story) was the strongest option. Look for the subject's own history before picking a generic look.
- **The local broker format** (Dalal Street) was included because the reader's expectations come from Indian broker notes.
- **Wall Street is US Letter**; everything else A4. Flagged on the canvas.
- **Pre-filled facts are flagged** for checking: NSE `DABUR`, BSE `500096`, Bloomberg `DABUR IN`, brand names, peer set (HUL, Marico, Emami, Godrej Consumer, Colgate).
- **Logos from Wikimedia/Wikipedia SVGs** import as clean vectors; a PNG "thumbnail" URL can return HTML instead of an image, so check the file before uploading.

## 4. Feedback Received

| Feedback | Rule it became |
|---|---|
| "i dont prefer a full slide of just graphs or just charts, make sure this balance stays" | No chart-only pages or slides; every chart row pairs with a text block ([taste profile §9](../../taste-profile.md)) |
| "find the logo of the stock from web and use that as well" | Subject company logo on every cover and header, next to the institution logo |
| Short tables leaving empty space (seen in QA) | Table rows stretch to fill their box |

## 5. Build Method

A shared builder script lives in the file as a hidden text node and runs through the AsyncFunction constructor, so each style is a THEME object and a deck is the same theme with `deck: true`. Block types: text, chart (bar, stack, combo, line, pie, scatter), img, table, kpi, quad (SWOT), cards, people, note, risk, rating. Charts are silhouettes grouped as "Chart placeholder (replace)"; exhibits number themselves.
