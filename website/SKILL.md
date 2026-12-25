---
name: ayushya-websites
description: "Ayushya's website design system: house style, motion, interaction components, scroll storytelling (Lenis + GSAP ScrollTrigger + Three.js), mobile QA, and Vercel hosting with security headers and an admin text editor. Use whenever designing, redesigning, animating, reviewing or shipping a website or landing page for Ayushya. For slide decks and explainer videos use ../decks/SKILL.md."
---

# Ayushya's Website Design System

Learned from building and redesigning websites over many feedback rounds. Start from the Vercel Web Interface Guidelines, [taste-skill](https://github.com/Leonxlnx/taste-skill) and [unslop](https://github.com/heydamir/unslop), then apply the rules below, which win any conflict.

## Read Order

1. [`../taste-profile.md`](../taste-profile.md): what I like and reject, in every medium.
2. [`../copy-and-data-integrity.md`](../copy-and-data-integrity.md): human copy, no em dashes, real numbers only.
3. [`references/web-design.md`](references/web-design.md): **always.** Palette, type, layout, accessibility, done checklist.
4. The rest as needed:

| File | Read when |
|---|---|
| [`references/motion.md`](references/motion.md) | Intro, logo animation, reveals, auto-cycling charts, smooth scroll, pinned scenes, 3D. |
| [`references/components.md`](references/components.md) | Picking interaction pieces from React Bits, Kokonut UI and similar libraries; contact card; particle logo. |
| [`references/mobile-and-qa.md`](references/mobile-and-qa.md) | Before calling any site done. |
| [`references/ship-and-secure.md`](references/ship-and-secure.md) | Deploying to Vercel, security headers, free domain, `/admin` editor. |
| [`case-studies/portfolio-website.md`](case-studies/portfolio-website.md) | A playful personal site: trading cards, superhero easter eggs, hidden reveals, still true to the resume. |
| `snippets/` | Code to copy (index below). |

## The Short Version

1. **Neutral page, one accent used for meaning.** For example near-black and near-white with emerald `#10B981`. No AI blue, no purple gradients, no blue + orange, no amber glows, no glassmorphism.
2. **Left-aligned hero with a real, working product window**, not an illustration. The logo is big and animated in the hero, and empty space is filled with something playable (the particle logo).
3. **Sentence case, Geist + Geist Mono, no italic serif accent words, no uppercase tracked labels.**
4. **A brand intro on every link**: white page, logo animates, the mark slides right, the site loads in. Under 2.8s.
5. **Things that can be clicked look clickable**: auto-cycle until touched, magnet buttons, slide to confirm.
6. **Scroll tells the story.** Smooth scroll, a pinned section that steps through the idea, a 3D moment that turns noise into the logo. All of it off under reduced motion.
7. **Borrow components freely, then make them mine**: strip glows, match tokens, add keyboard and reduced-motion paths. Never ship a library demo as-is.
8. **Every claim is real.** Unsourced numbers are cut. Something that already exists elsewhere is labelled as a precedent, not our idea, everywhere it appears.
9. **Mobile works as well as desktop**, verified with screenshots and the audit at 360 to 768px.
10. **Secure and shipped**: security headers, no exposed backend, a clean free URL, old links redirected. Give the person a table of live links at the end.

## Snippets

| File | What it is |
|---|---|
| [`mobile-audit.mjs`](snippets/mobile-audit.mjs) | Headless Chrome overflow and tap-target audit |

Components named in the guides (such as `DotGrid` or `ParticleLogo`) are described there, not shipped as code.
