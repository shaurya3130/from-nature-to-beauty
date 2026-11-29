# Project 2 — From Nature to Beauty
### A Cinematic AI-Powered Beauty Commercial (concept)

**Live:** https://shaurya3130.github.io/from-nature-to-beauty/
**Video:** [`video/from-nature-to-beauty.mp4`](video/from-nature-to-beauty.mp4) — 30 s · 1920 × 1080 · 30 fps · H.264/AAC

> Self-initiated concept film inspired by Soulflower. Fictional product (Rose Dew Radiance Elixir). Not an official Soulflower commercial.

A 30-second film in six scenes: opening rose macro → ingredients → product reveal → product details → ritual still life → closing hero and CTA.

![Desktop](screenshots/desktop.jpg)

## What is actually here
- **A real, playable MP4.** It is rendered frame by frame from `js/film.js` (vector motion graphics) using headless Chrome and ffmpeg. It is not live-action or AI-generated footage.
- **A temporary soundtrack synthesised in code** (`tools/make_audio.py`). Replace it with licensed music and record the voice-over for a real release.
- **A complete production package** for finishing the film with AI-generated footage in CapCut.

## Contents
| Folder / file | What |
|---|---|
| `video/` | Final MP4 + poster frame |
| `assets/storyboard/` | 10 storyboard frames (1920 × 1080) |
| `assets/visuals/` | Product hero, spotlight reveal, botanical background, 3 ingredient close-ups, ritual still life |
| `assets/frames/` | Opening and closing frames |
| `assets/promo/` | 4:5 poster and 9:16 story ad |
| `assets/text-overlays/` | Transparent PNG overlays (title, tagline, CTA, ingredient label) |
| `docs/storyboard.md` | Scene breakdown: timing, camera, motion, transitions, sound, VO |
| `docs/editing-timeline.md` | Track-by-track timeline (video, FX, text, music, SFX, VO) |
| `docs/voiceover-script.md` | Timed voice-over script with direction |
| `docs/capcut-editing-plan.md` | Step-by-step CapCut plan (keyframes, transitions, text, audio, export) |
| `docs/shot-prompts.md` | AI image/video prompts per shot |
| `tools/` | `render.html`, `render_video.py`, `make_audio.py` to re-render the film |

**Repository:** https://github.com/shaurya3130/from-nature-to-beauty

Part of a three-project concept portfolio for the AI Design & Video Editing Intern application: [The Botanical Edit](https://github.com/shaurya3130/the-botanical-edit) · [From Nature to Beauty](https://github.com/shaurya3130/from-nature-to-beauty) · [The Glow Festival](https://github.com/shaurya3130/the-glow-festival)

## Run locally
```bash
git clone https://github.com/shaurya3130/from-nature-to-beauty.git
cd from-nature-to-beauty
python3 -m http.server 8000   # open http://localhost:8000
```
Re-render the film (needs Python, `pip install playwright numpy`, `playwright install chromium`, ffmpeg):
```bash
python3 tools/render_video.py from-nature-to-beauty      # → video/from-nature-to-beauty-silent.mp4
python3 tools/make_audio.py nature /tmp/nature.wav
ffmpeg -i video/from-nature-to-beauty-silent.mp4 -i /tmp/nature.wav -map 0:v -map 1:a -c:v copy -c:a aac -shortest video/from-nature-to-beauty.mp4
```
