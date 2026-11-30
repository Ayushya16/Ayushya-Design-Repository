# Explainer Videos
> How I want animated explainers made. Learned from the Optimaa explainer (1080p, ~67s), which went through three rounds: a minimal motion-graphics cut, then a stick-figure presenter with voice and music, then a full rewrite because it "sounds too robotic" and looked like "a deck sliding through".
> Scripts: [`../video/mix.mjs`](../video/mix.mjs) (frames + voice + ducked music → MP4) and [`../video/music.mjs`](../video/music.mjs) (original background track, synthesised).

---

## 1. What I Want

1. **Not a slideshow.** Every scene has moving parts that act out the line: a sun rising and a clock spinning while someone types, calendar pages flipping, forms dropping into a pile, values flying along a curve into the logo, a grid being scanned. If a scene could be a slide with a fade, redo it.
2. **A story, not a feature list.** Open on a person with the problem ("Every morning, an engineer opens the same simulation and types the same seven values. Again."), then the product, then the steps, then where it goes next, then the line to remember.
3. **A presenter.** A stick figure whose head is the logo, with speech bubbles. It drops in, squashes on landing, waves hello and goodbye, points at what it is explaining, and the logo's dot orbits while it talks.
4. **A voice that sounds human.** Never the built-in Windows voice. Look up what reel creators use, pick a smooth voice, and save the first line in three or four candidates so I can choose.
5. **Music under the voice.** An original track (no licensing risk), ducked whenever the voice speaks, fading in and out.
6. **Captions**, word-highlighted as they're spoken.
7. **Same brand as the site and deck:** near-black background, Geist, one accent (mint `#34D399` / emerald `#10B981`), the same logo build as the website intro.
8. **Same facts as the site.** No figure the site doesn't make. Precedents are labelled as such ("Phone keyboards already do a little of this. We're taking it much further."). No personal email on screen, since a video can't be edited later.

## 2. Pipeline That Worked

| Step | How |
|---|---|
| Animation | One `explainer.html` at 1920×1080: SVG + GSAP (with MotionPathPlugin), driven by a timeline that can be seeked frame by frame. Opening it in a browser plays it in a loop for review. |
| Frames | A headless browser seeks the timeline at 30 fps and writes `f00000.jpg…` plus a `schedule.json` (total duration, and when each voice line starts) that `mix.mjs` reads. |
| Voice | [Kokoro](https://github.com/hexgrad/kokoro), free, open source and on-device. Default `af_heart` (warm, smooth); samples also in `af_bella`, `am_michael`, `bm_george`. ElevenLabs, CapCut and TikTok voices are what reels use, but need an account and send the script off the machine. |
| Timing | Each scene plays its animation, then holds until the presenter finishes the line. Lines run longer than the animation, so build timings from the voice durations, not the other way round. |
| Music | `music.mjs`: soft Fmaj7–Am7–Dm7–Cmaj7 pad, bass and a plucked melody at 80 bpm, rendered to WAV for the exact length. |
| Mix | `mix.mjs`: ffmpeg places each voice clip with `adelay`, ducks the music with `sidechaincompress`, limits to −0.4 dB, encodes H.264 + AAC. |
| QA | Look at a still from every scene, check the audio levels (voice clearly above music, nothing clipping), then ask me to listen, since the agent can't hear it. |

## 3. Script Rules

- 8–10 short lines, first person from the presenter or second person to the viewer.
- One idea per line. Contractions. Read it aloud before rendering.
- No em dashes, no "revolutionise", no "seamless" (see [`../../copy-and-data-integrity.md`](../../copy-and-data-integrity.md)).
- End on the brand line and the URL.

## 4. Don'ts

- Robotic TTS, stock music with unclear licences, sparkle "AI" effects.
- Scenes that are slides with a crossfade.
- Claims or numbers that aren't on the website.
- Calling an existing feature (phone keyboards) our idea.
