# Sheets Skill: Plain Working Spreadsheets
> How I want spreadsheets (Google Sheets, Excel) to look: appendices, calculation sheets, source lists. The aim is a sheet that looks like a person built it to do the work. Read [`../taste-profile.md`](../taste-profile.md) and [`../copy-and-data-integrity.md`](../copy-and-data-integrity.md) first.
>
> Template to copy: [`working-sheet-template.xlsx`](working-sheet-template.xlsx). All its figures are made up.

---

## 1. Where This Came From

A case-competition appendix was first styled like a slide: dark navy header bars with white text, headline-style titles, hidden gridlines, lavender section bands. My reaction: "this looks ai." The version below replaced it, and I liked it (December 2026).

| Looked AI-made | What replaced it |
|---|---|
| Dark navy header bar, white text | Light grey header, bold black text |
| Coloured title written as a claim | Short black label naming what the tab holds ("Sources", "Calculations") |
| Gridlines hidden, faint grey row lines | Gridlines on, thin black borders round every table cell |
| Pastel band behind each section row | Bold text, no fill |
| Default Arial | Calibri |

## 2. Specs

| Part | Setting |
|---|---|
| **Font** | Calibri throughout. Body 10, title 14 bold |
| **Title** | Cell A1, black, left-aligned, not merged. One plain line of context in A2 |
| **Header row** | Fill `#D9D9D9`, bold black. Row 4 on long tabs, with everything above it frozen |
| **Table** | All borders, thin, solid black. No banding |
| **Section row** | Bold label in the first column, no fill |
| **Our own estimates** | Fill `#FFF299`. This is the only coloured fill in the workbook |
| **Inputs from a source** | Blue text `#0000FF`. Formulas stay black |
| **Alignment** | Text left, numbers right. Long text wraps and sits at the top of the cell |
| **Gridlines** | On, in every tab |

Explain the yellow and the blue in A2 of the tab that uses them. If nobody needs to tell inputs from formulas, leave the colours out.

## 3. Tabs

Use only the ones the work needs.

1. **Claims:** each number shown in the deck, how it is shown, its live value, unit, type and source number.
2. **Sources:** number, source, publisher, what it was used for, what to be careful about, link.
3. **Calculations:** item, value, unit, type, how it is worked out, source or reasoning.
4. **Tests:** small what-if tables, with the plan used in the deck in yellow.

## 4. Rules

- Every worked-out number is a live formula. Type in only inputs and estimates.
- Label estimates as estimates. Never pass one off as a sourced figure.
- The claim titles used on slides and report exhibits do not carry over to sheets. Tabs get labels.
- No logos, merged banners, icons, emoji or dashboard tiles.
- When restyling a sheet, compare every value, formula and link before and after. Only the styling should differ.
- Check the sharing setting before linking a sheet from a deck, and leave out private names and bank details.
