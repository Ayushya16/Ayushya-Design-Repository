# Case Study: Eight One-Page Breakdowns
> Six company teardowns (Zepto, CRED, Rapido, BluSmart, Sarvam AI, boAt) and two VC thesis analyses (Elevation Capital, Peak XV), each a 1440 × 810 Figma frame on its own page, exported to PDF and shown in a "Teardown Dex" viewer on the owner's portfolio. Styles: [../references/one-slider-styles.md](../references/one-slider-styles.md). Code: [../references/one-slider-recipes.md](../references/one-slider-recipes.md).

---

## 1. Workflow That Worked

1. **Research first, numbers second, copy last.** Run several searches per subject. Where sources disagree (fund sizes, revenue measures, download counts), pick the measure one source states cleanly, label it exactly ("Revenue from operations", "at the upper price band"), or cut it.
2. **Draft the claim title before anything else.** If the title cannot fit on one line, the argument is not sharp enough yet.
3. **Map every number to one place on the page.** Write the list of figures and where each appears. If a figure shows up twice (e.g. a fund size in both the header and a chart), replace one with a different, relevant figure.
4. **Pick the style from the subject's name or nature** (see §3 of the style library).
5. **Build in one retry-safe script per page** (the script clears the page first), with the `WARN` overflow check.
6. **Screenshot, fix, screenshot once more.** Then import logos, export, and publish.

## 2. Lessons From Feedback and Failures

| What happened | Fix that became a rule |
|---|---|
| Titles wrapped to two lines on three pages and pushed every panel 46px down, so content overflowed. | One-line titles, ≤ ~55 characters at 36–38px. Compute panel heights from the space left under the subtitle. |
| A logo was first set as typed text in a brand-like font. The owner wanted the real marks. | Always import the official, current SVG from the company's own site. Typed wordmarks are not logos. |
| Stat tiles overflowed by 3–16px because a big numeral at 30px plus two lines plus a source tag did not fit. | Size numerals at 26–28px in tiles under ~110px tall; restack desc and source from the numeral's real height. |
| In the blueprint drawing, a long floor label ran into the window rectangles. | Measure label right edge vs the first window's x; shorten the label rather than shrinking the type. |
| Contour lines ran behind body text and hurt legibility. | Fill panels with the canvas colour so texture shows only in gutters and the header. |
| Same stat in two places (e.g. "34.4%" in a bullet and in the news headline). | Keep it in the verbatim headline; rewrite the bullet without the number. |

## 3. Copy Patterns

- **The Job as a scene:** "A farmer calls her bank's helpline and asks about a crop loan in Bhojpuri."
- **Bold lead-ins:** `Free rivals: OpenAI made ChatGPT Go free for a year in India from Nov 2025.`
- **Named bets:** *Sell Calls, Not Chat* · *The Trade-Up Pass* · *Bet on AI That Ends in a Payment* · *Surge Is the Real Fund Now*. Each has Why / Risk / Watch, and a pill saying it is the owner's idea, not the company's.
- **VC pages quote the firm's own words** for the thesis (with name, firm, occasion and month), then judge it.
