# SDS · Motion study

A Remotion reconstruction of the [Sandy Design Studio motion clip](https://motionface.cc/?recording=0b66f6e0-a1a5-457c-a4b2-d903a75df7f5). Independent visual study, 736 × 414, 30 fps, 634 frames (21.13 seconds). Silent.

## Run locally

Use Node.js 24 and npm. The first render may download Chrome Headless Shell.

```sh
npm ci
npm start
```

Select **Studio** in Remotion Studio. To check the TypeScript and render H.264 to `out/studio.mp4`, run the following in a second terminal.

```sh
npm run check
npm run render -- --crf=15
```

## Editing the sequence

| Frames | Implementation |
| --- | --- |
| 0–242 | SVG word cues, tracking, selection marks and tool icons in `src/type.tsx` |
| 243–377 | Rotating service list with interpolated focus, angle and opacity in `Wheel` |
| 382–501 | Ten perspective-transformed cards in `Reel` in `src/index.tsx` |
| 506–633 | Three SVG circles, animated lettering and caption wipe in `Signature` |

The renderer uses local DM Sans Variable as a typeface approximation. Each row of `src/orbit.json` stores three (x, y, diameter) measurements starting at frame 508, ordered by thin ring, thick ring and solid disc. The final pose holds after the last sample.

The blue backdrop, rectified card textures and caption mask in `public/` are still artwork derived from the reference. The carousel switches stills to approximate the embedded video edits. No source video or soundtrack is required. Original artwork and branding belong to their respective owners.
