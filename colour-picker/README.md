# Change the paint while the film plays

[Try it in The Lab](https://robcape.me/lab/damage-control/). Click the red dot, choose Electric blue and hit **Paint**. Switch to Lab lime while the fabric moves. The spray and finished print change colour in the same shot.

This standalone React and TypeScript example uses the Lab’s picker, shot timing and SVG filter. It plays the public 1080p cut. The website uses a smaller encode of the same edit.

## Run it locally

Use Node.js 22.13 or later and npm. From the repository root, run

```sh
cd colour-picker
npm ci
npm run dev
```

Open the local URL Vite prints. The first run downloads the [32 MB film](https://github.com/RobCape/damage-control/releases/download/v1.0.0/DAMAGE-CONTROL.mp4) and checks its SHA-256 digest. You can also save the file or your own render as `public/DAMAGE-CONTROL.mp4` before starting. [film.mjs](film.mjs) leaves an existing file alone.

Run `npm test` to check the colour maths and all 324 frame positions. Run `npm run build` to type-check and build the player into `dist/`. The build fetches the film if it’s missing. You only need Bloodshot to render a new scene.

## How the red dot works

1. [InkPicker.tsx](InkPicker.tsx) passes a hex colour to the player. The five swatches and the browser’s colour input use the same callback. Original red switches the filter off.
2. [ink.ts](ink.ts) turns the hex value into an SVG colour matrix. For each channel, it mixes the original red channel with the average of green and blue. A bright droplet stays bright. A fold in shadow stays dark.
3. [DamageControl.tsx](DamageControl.tsx) overlays those pixels on the original video. The last matrix row sets opacity to `clamp(11 × (R − G) − 0.28, 0, 1)`, with channels between 0 and 1. The white tee and black lettering show through because their red and green values are nearly equal.

The collar tag and cannons are red too. To keep them out of the effect, `inkArea` selects a rectangle for each shot using the video frame time. The spray shot also puts a small patch of the original collar back on top.

| Frames at 24 fps | Area |
| --- | --- |
| 0–113 and 282–323 | Original picture |
| 114–149 and the poster | Spray between the two nozzles |
| 150–173 and 234–251 | Full close-up |
| 174–233 and 252–281 | Centre of the tee |

## Remix it

Add a swatch to `inks` in [ink.ts](ink.ts). Keep the source colour first. For another film, adjust the frame rate, shot boundaries and mask rectangles. The filter selects pixels by colour and position, so other reds inside the mask can change too. A different source colour needs a different matrix.

The effect runs in the page. The MP4 keeps its original colours, including when downloaded or shown in a separate player.

The example code is [MIT licensed](../LICENSE). The film, poster and original artwork are [CC BY 4.0](../LICENSE-ART.md) by RobCape, The Lab.
