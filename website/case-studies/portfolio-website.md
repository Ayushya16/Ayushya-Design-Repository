# Case Study: Personal Portfolio (Trading Cards × Superheroes)
> My portfolio at [ayushya-personal-website.vercel.app](https://ayushya-personal-website.vercel.app). The opposite end of the house style from Optimaa: playful and full of secrets, but still professional and true to the resume. Plain HTML, CSS and JS, deployed with `vercel --prod`.

---

## 1. The Idea

- **The resume is a trading card collection.** Each job is a card, its bullets are the card's "moves", and the moves carry real numbers from the resume.
- **Dark first, edgy and professional.** Near-black with a moss tint; coral and moss green taken from my own photo. Tall heavy headlines, cut-corner cards with coloured edges, big coloured numbers. The text itself stays clean.
- **Superhero layer:** Gotham skyline behind the intro, Captain America shields for competition wins (click to throw), six Infinity Stones for six skills each with one line of proof, the snap, Thor's hammer that lifts only after five secrets, an arc reactor that charges with scroll and takes you to the top, Flash and Jarvis in the terminal, the Bat-Signal as the light/dark switch.
- **Secrets tracker** with hints. Finding them all makes the trainer card holographic.

## 2. What the Feedback Changed

| Ask | Change |
|---|---|
| "Make it as good as you can, keep the fun, align everything to my current resume." | Rebuilt as trading cards; numbers not on the resume removed; dates and titles updated. |
| "Dark themed overall, more superhero elements, edgy and professional mix." | The superhero layer above. Purple gradient gone. |
| "Add Optimaa, but not on the resume." / "Don't give Optimaa a secret identity." | Founder card added, **plain and serious**: no joke treatment on the startup. |
| Remove three easter eggs (Professor Oak lights, Konami, `sudo hire`). | Removed, including the hints that pointed at them; counts and progress kept consistent. |
| "Add a scrolling animation." | Section reveals on scroll. |
| "Every visit starts the secret counter at zero, refresh goes back to the top." | Progress resets per visit; `history.scrollRestoration = 'manual'`. |
| "A liquid glass reveal. I didn't mean a little bubble on the card: make it invisible, reveal only when someone naturally hovers, and the whole trainer card, not just the photo." | **Hidden-until-hover glass reveal across the whole card.** Easter eggs reward natural behaviour, they don't advertise themselves. |
| "Make the Optimaa logo a hovering 3D particle logo that disintegrates." | Particle logo in the Optimaa section (same idea as the Optimaa site, see [`../references/motion.md`](../references/motion.md)). |
| "'He takes orders in the terminal' doesn't hint at Flash. Make it 'the fastest man alive'." | **A hint must point at the answer.** Check each hint against its answer before shipping. |
| Associate Consultant at a consulting club with its logo. | Added under Leadership with the real logo from the web. |
| New internship added: "ew shitty design, no 'starting when' stuff." | Countdown, "New card" ribbon, foil shimmer and "up next" line removed. **All cards look the same**: same layout, animation and flip, only the colour differs. |
| "Show work experience in a more creative way than a 2×2 grid, and put consulting projects in a 2×2." | Tried a fanned **hand of cards** (one played, others tilted behind). |
| "Something else: I want all four visible at the same time." | **Cards dealt on a table**: one row, each at a slight angle and height, straighten and lift on hover, a dashed timeline rail with a dot per company under them. 2×2 below 1080px, one column on phones. Consulting projects became 2×2 tiles with a teal top edge. |

## 3. Lessons

- **Everything visible at once beats a clever reveal** for core content like work history. Save hide-and-seek for the easter eggs.
- **Uniform cards.** A new item gets the same design as the others, not a special badge or countdown.
- **Fun never touches the facts.** Every number on a card is on the resume; anything I wrote in the owner's voice (skill lines, subtitles) is flagged for checking.
- **Keep a dated backup folder before each redesign** (the site is not in git), and give the person a local preview before deploying a big change.
- **Deploy when done** (`vercel --prod`), then confirm the live page serves the new version; a hard refresh may be needed for cached files.

## 4. December 2026 Additions

- **The intro is the front door.** The plain link always opens on the capsule-ball intro, every visit, not once per session. A deep link (`#lab`, `#experience`) skips it and lands on that section. Set the class in the pre-paint script from the hash, so there is no flash.
- **A pixel lab as an optional way in, not the default.** An original pixel-art room (own characters, never existing game IP even as a tribute) where every object opens one part of the site. The owner first wanted it as the landing page, then chose the normal site as default with one "Visit the Lab" button under the trainer card and a hinted `lab` command in the contact terminal. Single-section views show a "Back to the lab" button; the full site does not.
- **Show work in one frame.** Teardowns live in one Pokédex-style device: previews on the left screen, a short brief of the insight on the right, prev/next buttons labelled with the neighbour's name, and an "Open in full" popup with a download, like the resume popup. Styles for the pages themselves: [one-slider-styles.md](../../decks/references/one-slider-styles.md).
- **Names are the owner's call** (Professor Bruce Wayne; Robin, Nightwing and Red Hood as the three starters). Restyle the sprite to match a new name.
