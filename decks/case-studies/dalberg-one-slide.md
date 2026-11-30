# Case Study: Consulting Application One-Slider (Mix Mode, Client Brand)
> Canonical example of **Mix mode**. A single 16:9 slide for a development-consulting internship application (Dalberg, India, 2026) on girls' education in Bihar. Built over 9 iterations in Figma, with feedback from an ex-Dalberg consultant and a peer.
> Figma: [Options 6 to 9](https://www.figma.com/design/1p4O9Xtf2EhLWWKN5dXefx) (Option 9 = node `238:2`, the final).

---

## 1. Brief and Feedback That Shaped It

- **Brief:** one slide on a topic you care about: your experience, your perspective, and the connection to the firm.
- **Ex-firm reviewer:** story first, they weigh how incidents shaped your opinions more than solutions. Three panels, left to right, each top to bottom: micro → macro → application/fit. Use the firm's colours, consistent visuals, visible icons. Drop the "how to close the gap" timeline. A link to a solution note is fine.
- **Peer reviewer:** gender of the people in the story must be clear before the perspective section. Title must state the problem.
- **Comparison with a peer's slide:** borrow evidence techniques (real quoted voice, own primary-research numbers, news headlines as evidence, claim-led points, a stakes line), not their solution-heavy structure.

## 2. Iteration History (What Changed and Why)

| Option | Look | Lesson |
|---|---|---|
| 6 (original) | Dark charcoal-teal gradient, ivory text, amber stats, blue headings | Owner's own theme. Kept untouched. |
| 7 | Same dark theme, three horizontal bands, fork graphic, stat tiles with mini bars, timeline | Tinted boxes → dotted boxes. Repeated stats replaced. Perspective and firm-connection segments labelled clearly. |
| 8 | Client palette (maroon/sand/charcoal), Funnel fonts, three equal vertical panels | Built from the ex-firm feedback. Then: removed arrows, numbered headings and the fork; added grouped bar chart with legend, illustration, two-column icon lists, activist quote. |
| 9 | Copy of 8 with a compacted middle panel | Added news headline cards with real logos without removing anything. "42% can" → "58% **can't**". |

## 3. Final Anatomy (Option 9, 1440 × 810)

```
+--------------------------------------------------------------------------------------+
| KICKER (firm, role, year)                                                            |
| TITLE 38px Funnel Display Bold: problem stated as a claim                            |
| Subtitle 17px Funnel Sans: what the slide walks through                              |
+----------------------------+----------------------------+----------------------------+
| WHAT I SAW UP CLOSE        | THE BIGGER PICTURE IN INDIA| WHAT I DID, AND WHAT I     |
|                            |                            | NOW THINK                  |
| [dotted] Story 1 + icon    | Hero stat 41% + caption    | [dotted] CRY micro fix     |
|   maroon italic reflection | [dotted] grouped bar chart | [sand] perspective box     |
| [dotted] Story 2 + icon    |   with legend              | What would move it (icons) |
|   maroon italic reflection | 2 stat tiles (58% can't)   | [dotted] Why Dalberg       |
| Illustration (2 women)     | IN THE NEWS: 3 logo cards  | Activist quote             |
| [maroon solid] What it     | WHERE THE GAP SITS |       | Link to one-page note      |
|   changed in me            | WHO CAN FIX IT (icons)     |                            |
+----------------------------+----------------------------+----------------------------+
| Sources line, 9px                                                                    |
+--------------------------------------------------------------------------------------+
```

### Middle panel geometry (x 500 to 940)
- Hero stat: y 156 to 228.
- Bar chart dotted box: y 238 to 440.
- Two stat tiles: y 450, x 500 and x 726, w 214, h 68.
- "IN THE NEWS" label: y 528. Three dotted cards: x 500 / 650 / 800, w 140, y 542 to 636. Logo rect at top of each, image fill `FIT`.
- Two-column icon list ("Where the gap sits" / "Who can fix it"): y 646.

## 4. Palette (from dalberg.com HTML)

| Token | Hex | Use |
|---|---|---|
| Maroon | `#881946` | Accent: big numbers, emphasised words, icon rings, takeaway block, focus bars |
| Sand | `#F5D59A` | Reflection box fill, badges |
| Sand dark | `#D9A94E` | Comparison bars in charts |
| Charcoal | `#313131` / `#494949` | Body text / secondary text |
| Light | `#F1F3F9` | Rare subtle backgrounds |
| White | `#FFFFFF` | Canvas, icon circles |

## 5. Typography

| Role | Font | Size |
|---|---|---|
| Title | Funnel Display Bold | 38px |
| Subtitle | Funnel Sans Regular | 17px |
| Panel headings | Funnel Display SemiBold, Title Case | 15–16px |
| Body | Funnel Sans Regular / Medium | 10.5–12px |
| Emphasis word | Funnel Sans SemiBold, maroon | same as body |
| Reflections | Funnel Sans Italic, maroon | 11px |
| Big stats | Funnel Display Bold, maroon | 26–60px |
| Sources | Funnel Sans Regular, charcoal 70% | 8–9px |

Funnel has no `↗` glyph: write links as plain underlined text.

## 6. Evidence Used (All Sourced On-Slide)

- NFHS-5: women 20–24 married before 18, 41% Bihar vs 23% India; 42% of women can go alone to all three places (market, health facility, outside village), so 58% can't.
- ASER 2023: smartphone ownership 19.8% girls vs 43.7% boys (among youth who can use one).
- UDISE+ 2023-24: Grades 9–10 dropout 25.6% Bihar vs 14.1% India.
- PLFS 2023-24: labour force participation 41.7% women vs 78.8% men.
- Three real news headlines (ThePrint, The Federal, Outlook), quoted verbatim, dated, hyperlinked.
- Quote: Malala Yousafzai, UN Youth Assembly, 2013.

## 7. Reusable Takeaways

1. Panel headings that tell the arc in plain words beat numbered headers.
2. Personal story boxes end with one italic accent-coloured reflection line: what the incident taught.
3. One solid accent block ("What it changed in me") is the slide's thesis in the owner's voice.
4. The middle panel proves the story is not a one-off: hero stat → chart → tiles → news → where/who.
5. The right panel shows action and fit, and links out for solution depth rather than putting it on the slide.
