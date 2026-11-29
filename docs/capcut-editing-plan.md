# From Nature to Beauty — CapCut Editing Plan

Use `video/from-nature-to-beauty.mp4` as the offline reference: every timing below matches it.

## 1. Project setup
- New project → ratio **16:9**, 1080p, 30 fps.
- Import AI-generated clips (see `shot-prompts.md`), product packshot PNG, the transparent overlays in `assets/text-overlays/`, music and the recorded VO.
- Drop the reference MP4 on a top track at 0% opacity (or muted) to align cuts, then delete it before export.

## 2. Assemble (main track)
Lay clips at: 0–4, 4–8, 8–13, 13–16, 16–19, 19–25, 25–30 s (see `editing-timeline.md`).

## 3. Camera moves (Keyframes)
- Scene 1: Scale 100% → 107% across 4 s, Rotation 0° → 2°.
- Scene 3: Position Y +80 → 0 on the product layer over 1.7 s (ease out); Scale 100% → 105% on the background.
- Scene 5: Position X −70 → 0 over 6 s.
- Scene 6: Product Scale 94% → 100% over 1.1 s (“Bounce out” curve, subtle).

## 4. Transitions (Transitions tab)
- 1→2: a circular reveal (“Circle”/“Shape” mask transition), 0.5 s.
- 2→3: “Black fade”, 0.45 s.
- 3→4 and 4→5: “Dissolve”, 0.45–0.5 s.
- 5→6: “Light leak”/“Flash” style, 0.8 s.
- 16 s: hard cut on the beat (no transition).

## 5. Text & motion graphics
- Import overlay PNGs or recreate with Text: Cormorant Garamond (headlines) + Manrope (small caps).
- Animation In: “Fade in” + 28 px “Slide up”, 0.8 s, ease out; stagger the second line by 0.3 s.
- Call-outs (13–16 s): a thin gold line shape with a Mask/Scale keyframe from 0% → 100% width, 0.6 s apart.
- Light sheen (10 s): a white gradient rectangle, rotated −14°, opacity 30%, Position X keyframed across the bottle in 1.2 s.

## 6. Audio
- Music: a licensed cinematic-ambient track from CapCut’s commercial library (check the licence for ads), ~72 BPM. Lift at 8 s, soften 13–19 s, resolve 25–30 s.
- SFX at 3.3 (drip), 7.3 (whoosh), 10.0 (shimmer), 13.0 (chime), 17.1 / 18.6 (drips), 24.4 (whoosh), 26.6 (chime).
- VO: duck music −10 dB under each line; light de-ess and compression.

## 7. Colour & finish
- Adjust: slight warmth (+8), lifted shadows, lowered highlights; a gentle vignette.
- Add auto captions for sound-off viewing; style in Manrope.

## 8. Export
- 1080p · 30 fps · high bitrate · MP4.
- Cut-downs: 9:16 Reel (re-frame with Canvas), 1:1 feed cut (scenes 1, 3, 6), 6 s bumper.
