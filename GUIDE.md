# Guide: What This Repo Is, Ayushya's Taste, and What to Use It For
> New here? Read this page first. It covers the whole repo in about five minutes. The exact rules live in the files it links to.

---

## 1. What This Repo Is

This is Ayushya's design taste, written down. It covers slide decks, reports, spreadsheets, websites, resumes and explainer videos.

Most of it came from real work. Ayushya made something, people reacted, Ayushya kept some parts and threw others out, and the reason was noted here. So when a rule looks oddly specific, there is usually a rejected draft behind it.

It has two kinds of reader:

- **AI assistants** (Claude, Cursor, Gemini and others). They read the files and build in this style without being told the same things again.
- **People.** Teammates, or anyone who wants to see how the decisions get made.

It is mostly written guidance, not a component library. There is a little code and one spreadsheet template, but no slide template to download.

## 2. How It Fits Together

| Layer | Files | What it answers |
|---|---|---|
| **Taste** | [`taste-profile.md`](taste-profile.md) | What does Ayushya like and reject? This wins over everything below it. |
| **Words and numbers** | [`copy-and-data-integrity.md`](copy-and-data-integrity.md) | How should the text sound? When can a number be used? |
| **Medium** | `SKILL.md` in [`decks/`](decks/SKILL.md), [`reports/`](reports/SKILL.md), [`sheets/`](sheets/SKILL.md), [`website/`](website/SKILL.md) | How is this kind of thing built? |
| **References** | `references/` folders | Exact colours, fonts, sizes and recipes for each style |
| **Case studies** | `case-studies/` folders | What was made, what the feedback changed, what to reuse |

Read from the top down, and stop when you have enough for the job.

## 3. Ayushya's Taste

**In one line:** dense, well-aligned, evidence-led work with one confident colour, made to look like a person designed it.

### The ideas behind it

1. **The story comes first.** Say what happened and why it matters, then the solution. A title should make a point, not name a topic: "Most Riders Quit in Week One" rather than "User Analysis".
2. **Full, but never messy.** A lot of information is welcome when every block sits on the same grid. Empty pockets and uneven edges are not.
3. **One colour does the talking.** Neutral page, one accent, used only where the eye should go. On client work the colours come from the client's own brand.
4. **Proof, or cut it.** Every number needs a source and something to compare it with. If it can't be checked, it goes.
5. **Charts and words together.** No page of only charts, and no wall of text either.
6. **It should not look AI-made.** This is the most common reason a draft gets rejected.
7. **Match the mood to the job.** A board deck is calm, a fest deck is loud, a spreadsheet is plain. Personality is welcome where it fits.
8. **Borrow the idea, not the look.** Inspiration gets reworked until it is clearly its own thing.

### Yes and no

| Yes | No |
|---|---|
| Big claim title with one phrase in the accent colour | Generic titles like "Overview" or "My Perspective" |
| Dotted outline boxes, plus one solid block for the main takeaway | Pastel boxes everywhere, coloured header bars on every block |
| Layout that makes the reading order obvious | Arrows and 01, 02, 03 badges to force it |
| White, warm off-white, dark grey or moss backgrounds | AI blue, purple gradients, blue with orange, glows, glass effects |
| Real logos, real photos, exact headlines | Company names typed where a logo belongs, stock pictures, reworded headlines |
| Outline icons that are easy to see | Tiny, pale icons and thin grey text |
| Plain, human sentences | Em dashes, buzzwords, sparkle badges |
| Things that look clickable when they are | Scroll progress bars, click sparks, "new" ribbons |

### How it changes by medium

| Medium | What it looks like |
|---|---|
| **Decks** | Three moods: Professional (consulting), Mix (evidence with personality) and Funky (loud, saturated cards). Title Case headings. |
| **Reports** | A4, each chart beside its explanation, numbered exhibits, both logos on every page. Seven styles to choose from. |
| **Spreadsheets** | Calibri, grey headers, thin borders, gridlines on. A working file, not a slide. |
| **Websites** | Neutral page, Geist, sentence case, a real product window in the hero, motion that has a purpose, and mobile as good as desktop. |
| **Videos** | An animated story with a presenter, a natural voice and music. Never slides with a fade. |
| **Resumes and letters** | One page, equal-length bullets, the same number of bullets in each section. |

An explicit request always beats these defaults. If Ayushya asks for a black deck, make it black.

## 4. What You Can Use It For

| You want to make | Start with |
|---|---|
| A consulting or strategy deck | [Professional mode](decks/references/professional-mode.md) |
| A case competition entry | [Two-slide case deck](decks/case-studies/two-slide-case-deck.md) |
| A one-slide application | [Dalberg one-slider](decks/case-studies/dalberg-one-slide.md) |
| A sponsor or partner proposal | [Conquest proposals](decks/case-studies/conquest-partner-proposals.md) |
| A client proposal for a consulting club | [Consulting proposal](decks/case-studies/consulting-proposal-deck.md) |
| A startup pitch deck | [Mix mode, Style D](decks/references/mix-mode.md) |
| A fest or creative deck | [Funky mode](decks/references/funky-poppy-mode.md) |
| A company teardown or VC thesis page | [One-slider styles](decks/references/one-slider-styles.md) |
| A resume or cover letter | [Resumes and cover letters](decks/case-studies/resumes-and-cover-letters.md) |
| An equity or research report | [Reports](reports/SKILL.md) |
| A deck that pitches a report | [Report to deck](reports/references/report-to-deck.md) |
| An appendix, calculation or source sheet | [Sheets](sheets/SKILL.md) and the [template](sheets/working-sheet-template.xlsx) |
| A website or landing page | [Websites](website/SKILL.md) |
| An explainer video | [Explainer video](decks/references/explainer-video.md) |

It also helps with jobs that aren't about making something new:

- **Reviewing a draft.** Check it against the yes and no table, then the full [taste profile](taste-profile.md).
- **Cleaning up AI-made work.** The ban list in the [README](README.md) names the usual signs.
- **Checking text and numbers** before anything goes out, using [copy and data integrity](copy-and-data-integrity.md).
- **Briefing a teammate** so shared work comes out in one style.
- **Choosing fonts** with the [typography guide](decks/references/typography-and-fonts.md).

## 5. How to Use It

**With an AI assistant.** Point it at this repo, or give it `taste-profile.md` and the `SKILL.md` for your medium. Then say what you need:

> Read taste-profile.md, copy-and-data-integrity.md and decks/SKILL.md. Make a five-slide partner proposal in Mix mode, using the partner's own brand colours. Use only the facts I give you, and tell me what still needs checking.

To review something instead:

> Review this deck against taste-profile.md. List what breaks the rules, worst first. Don't change anything yet.

**As a person.** Find your job in section 4, open that one file, and copy the structure. Swap in your own colours, words and facts.

## 6. What It Is Not

- **Not universal design law.** It is one person's taste. Some rules would be wrong for someone else.
- **Not a source of facts.** Example numbers show layout. Don't reuse them as data.
- **Not finished.** It changes as new work gets feedback. When two rules disagree, the taste profile wins.
- **Not openly licensed yet.** Ask Ayushya before republishing files from here. Logos and brand names belong to their owners.

## 7. Keeping It Useful

After a project, add only what was learned: what was liked, what was rejected and the reason. New preferences go in `taste-profile.md`, and worked examples go in the right `case-studies/` folder. The repo is public, so leave out client names, private numbers and contact details unless they are already public.
