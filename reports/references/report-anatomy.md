# Equity Research Report Anatomy
> What goes in a report, in what order, and why. Built from the CFA Research Challenge guides, Motilal Oswal, ICICI Direct, Bajaj Broking and Equentis reports, and an academic Delhivery report.

---

## 1. Report Types (Pick One First)

| Type | Length | When |
|---|---|---|
| **Initiating coverage** | Long: 20 to 100+ pages at brokers; the CFA Research Challenge caps it at 10 pages + 10 of appendix | First report on a stock. The full story. |
| **Company update / result note** | 2 to 8 pages | After quarterly results or a big event (acquisition, guidance change). |
| **Flash note** | 1 to 2 pages | Same-day reaction. |
| **Retail one-pager** (ICICI Direct "Shubh Nivesh", Bajaj "MTF pick") | 1 to 4 pages | Short buy idea for retail clients. |

For a student or portfolio piece, the **CFA Research Challenge format** (10 pages + appendix) is the best target. It is the only one with a published section list and a scoring rubric.

---

## 2. Page 1: The Cover / First Page

Every real report (MOFSL, ICICI Direct, Bajaj Broking) and the CFA guidelines put the same items on page 1:

**Header strip (top)**
- Company name, ticker (NSE/BSE/Bloomberg code), sector, report type ("Initiating Coverage | Sector: Utilities"), date.
- **CMP** (current price, with "as of" date), **TP** (target price) with **% upside**, **Rating** (BUY / NEUTRAL / SELL), target period (6 to 12 months).

**Left or right sidebar (narrow column, about 30% width)**
- **Stock info table:** market cap (INR bn / USD bn), shares outstanding, 52-week high/low, free float %, 12M average traded value, face value.
- **Financial snapshot:** 3 forecast years (FY27E, FY28E, FY29E): Sales, EBITDA, EBITDA margin, Adj. PAT, EPS, BV/share, ND/Equity, RoE, RoCE.
- **Valuations:** P/E, EV/EBITDA (or P/B for banks) per forecast year.
- **Shareholding pattern:** Promoter / FII / DII / Others over the last 3 to 4 quarters, plus promoter pledge.
- **Stock performance chart:** 1 year, stock vs Nifty rebased; 1M/3M/6M/12M returns.

**Main column (about 70% width)**
- **Headline:** a claim, not a label ("Diversification and strong balance sheet fuel growth").
- **4 to 6 bold sub-headed paragraphs**, each a thesis point with a number in it, ending in **"Valuation and view"** (method + multiple + TP) and **"Key risks"** (numbered, one line each).

> This is the Pyramid Principle in report form: the answer (rating + TP) is on page 1, and everything after it is evidence.

---

## 3. Body Sections (CFA Research Challenge order + scoring weight)

| # | Section | CFA points | What goes in it |
|---|---|---|---|
| 1 | **Investment Summary** | 15 | Brief company description, recent developments, earnings forecast, valuation summary, the rating. **Why is the stock mispriced, and what will make the market re-price it (catalysts)?** |
| 2 | **Business Description** | 5 | Products, segments, revenue mix, key drivers of revenue and cost. Charts: segment mix pie, geography split, capacity build-out. |
| 3 | **Industry Overview & Competitive Positioning** | 10 | Industry size and growth, peer set, Porter's Five Forces, market share, the moat. Peer comparison table. |
| 4 | **Financial Analysis** | 20 | Historical performance + forecasts, margin trends, return ratios, earnings quality (one-offs, accounting policies), industry KPIs (e.g. NIM/GNPA for banks, revenue/kg for chemicals). |
| 5 | **Valuation** | 20 | More than one method: DCF (WACC, terminal growth, sensitivity table) + relative (P/E, EV/EBITDA vs peers and vs own history) or SoTP for conglomerates. Ends in the TP. |
| 6 | **Investment Risks** | 15 | Operational, financial, regulatory, legal. Ideally a risk matrix (probability × impact) and a bull/base/bear scenario on the TP. |
| 7 | **ESG** | 15 | Environmental, social, governance: board, pledges, related-party deals, emissions. |
|  | **Appendix** |  | Full P&L, balance sheet, cash flow, ratio tables, DCF workings, peer tables. |
|  | **Rating legend + disclosures** |  | Rating bands (MOFSL: BUY ≥15%, NEUTRAL −10% to 15%, SELL < −10% expected 12M return), analyst certification, conflicts of interest, disclaimer. Indian brokers add SEBI RA registration details. |

**Common add-ons in real broker initiations:** "Story in Charts" (MOFSL: one numbered chart per thesis point, 01 to 08), a management/corporate-governance page, a quarterly snapshot, and "Key monitorables".

---

## 4. Exhibit Conventions

- Every chart is an **"Exhibit N"** with a claim title ("RE share of EBITDA rises to 37% by FY29E"), not a label.
- Source line under every exhibit: `Source: Company, MOFSL estimates`.
- Forecast years carry an **E** (FY27E). Use INR bn / crore consistently; state it in the axis or title.
- Standard charts: revenue + margin combo, capacity build-out stacked bars, return ratios over time, P/E or EV/EBITDA band (1-year forward vs historical average ± 1 SD), peer valuation scatter, DCF sensitivity grid (WACC × terminal growth), TP scenario bar.

---

## 5. How It Maps onto My Design Repo

The design repo has **no equity-report case study yet**. The closest fit is **Professional mode** ([`../../decks/references/professional-mode.md`](../../decks/references/professional-mode.md)), applied to an A4 document instead of 16:9 slides.

| Report element | Design repo rule |
|---|---|
| Page-1 headline + thesis sub-heads | Action Titles: full-sentence claims, never "Financial Analysis" alone (professional-mode §3). |
| Investment summary on page 1 | Pyramid Principle / answer first (professional-mode §2). |
| Exhibits | One good chart over several decorative ones; direct value labels; accent for the company, darker neutral for peers (taste-profile §2). |
| Every number | Sourced on the page, compared to something (vs peers, vs history), never repeated (taste-profile rules 5 to 7, copy-and-data-integrity §3). |
| Palette | Professional: navy `#0A192F`, slate `#475569`, hairlines `#E2E8F0`; green `#166534` for upside, crimson `#991B1B` for risk. No AI blue. |
| Containers | Hairline or dotted outline boxes, no tinted pastel fills; one solid block for the rating/TP. |
| Copy | No em dashes, plain verbs, varied sentence length; no "robust/leverage/pivotal". |
| Iteration | `Option N` / `vN`; never overwrite the original. |
| Fonts | Inter or Plus Jakarta Sans for text, a mono (JetBrains Mono / IBM Plex Mono) for tables and tickers. |

**Known tension:** broker reports are full of bullets and dense tables. My taste profile wants text-heavy pages turned into visuals. The compromise: keep the dense sidebar tables (readers expect them), but turn each thesis point into a claim-titled exhibit (MOFSL's "Story in Charts" model).

---

## 6. The Delhivery Template (the format this report follows)

An academic Delhivery report: 33 pages, 540 × 780 pt, exported from PowerPoint. It is an academic report ("Academic Research | Not for Recommendation" on every page), with the company wordmark top-right and red/grey styling. Its sections in order:

1. **Page 1 snapshot:** About the company, Key Highlights, Brief Outlook on the left. On the right: Recommendation / CMP / Target, Stock Data, a 1-year relative performance chart against the Nifty, Absolute Returns, Financial Summary (FY25, FY26E, FY27E) and "Prepared by".
2. Global Economy, then Indian Economy (each with a projection chart).
3. Global industry, then Indian industry.
4. Business segments, shown as process flows.
5. Quarterly Result Analysis: bullets plus a quarterly table.
6. Management Analysis: a table of name, qualification and experience over 3 pages; then Board of Directors.
7. Shareholding Pattern (table, shareholders above 1%, donut, FII/DII trend), Remuneration, Board attendance.
8. Quarterly financials and projections table.
9. Revenue, EBITDA margin vs peers, Trade Receivables, Goodwill.
10. DuPont Analysis (3 pages), Ratio Analysis, ROIIC.
11. Valuation: DCF.
12. SWOT, PESTLE.
13. Story on Charts (3 pages).
14. Peer stock performance (1-year and 3-year), Analyst Coverage table.

**Gaps against the CFA rubric:** no ESG section, no relative-valuation page, no explicit Investment Risks page, no disclaimer page. The Dabur template adds all four (see [the case study](../case-studies/dabur-equity-report.md)).
