# DAMAGE CONTROL

**Designed for questionable decisions.**

A floating white tee goes through a hydraulic press, two paint guns and a wind tunnel. The mess turns into the back print. A fictional streetwear spot from The Lab.

[![DAMAGE CONTROL back print in the test chamber](preview.jpg)](https://github.com/RobCape/damage-control/releases/tag/v1.0.0)

**[Download the film (MP4, 32 MB)](https://github.com/RobCape/damage-control/releases/download/v1.0.0/DAMAGE-CONTROL.mp4)** · 13.5 seconds · 1920 × 1080 · 24 fps · stereo

The film contains fast-moving areas of red and white during the press and paint tests.

[Explore the scene](damage_control.blood) · [How it works](#inside-the-experiment) · [Reuse the project](#licences)

## Make a frame

The film lives in [damage_control.blood](damage_control.blood). It builds the shirt, the chamber, the lettering and the soundtrack from code. No stock footage, garment models, music files or downloaded graphics are needed.

Tested on Apple Silicon with Metal ray tracing, Xcode, Git and FFmpeg. The paint uses Bloodshot’s Metal sphere clouds. The macOS text renderer sets the closing line and test report.

```sh
git clone https://github.com/RobCape/damage-control.git
cd damage-control
bash setup.sh
bash build.sh
cd engine
./target/damage_control --lint
BLOODSHOT_SPP=6 ./target/damage_control --size 960x540 --scale 1 --still target/paint.png --at f124
cd ..
```

Setup fetches [Bloodshot v0.1.1](https://github.com/anomalyco/bloodshot/tree/ff7732d4d40683674059ffa9d87e336167136947) and runs its toolchain installer for Blood 0.0.23. The build copies the film into the checkout’s flagship examples. Edit the root file and rebuild to keep your changes.

## Render the spot

```sh
bash render.sh
bash finish.sh
```

Open `review/DAMAGE-CONTROL.mp4`. Bloodshot renders the 3D scene, typography and synthesized foley. FFmpeg encodes the movie. The finishing script keeps the picture intact, softens the sound in the two fabric close-ups, adds chapters and places the MP4 index at the front for playback.

The render uses eight samples per pixel. For a more detailed frame, try the following from the project root.

```sh
cd engine
BLOODSHOT_SPP=32 ./target/damage_control --stills target/prints --at f3,f43,f124,f227,f244
cd ..
```

For a decoded contact sheet and signal checks, put the standalone Bloodshot 0.1.1 CLI on your PATH or set `BLOODSHOT_BIN` to its absolute path. Run `bash check.sh`. The output goes to `checks/` and `review/contact.png`.

## Inside the experiment

| Frame | Cue | Where to start |
| --- | --- | --- |
| 0 | A focus pull from the label to the ribbing | `tag`, `rib`, `lens` |
| 30 | The clean garment floats between the plates | `torso`, `sleeve`, `jersey` |
| 69 | Maximum compression | `crush`, `deform`, `set`, `steel` |
| 114, 128 | The two guns fire | `nozzle`, `mark` |
| 150 | The wind twists the hem first | `gust`, `deform` |
| 198 | The final ink map switches in the mist | `ink`, `vapor`, `expose` |
| 234 | The camera moves in on the star | `lens` |
| 282, 298 | The wordmark lands, then the test report | `stamp`, `endboard`, `score` |

### Put the print on the cloth

The mesh stores texture coordinates before deformation. Every exposure reconstructs the garment from its rest position and the film clock, then recomputes the normals. The ink follows each fold because the coordinates stay fixed. Change `mark` to replace the burst. The custom stencil in `glyph` drives the shirt, neck label and end card.

### Cheat the impact

The press travels through the clearance above the collar before the fabric compresses. Several waves of different lengths push the cloth forward as the gap closes. The wind moves the hem farther than the shoulders. These are art-directed deformations. They approximate fabric motion without running a cloth solver.

Each gun fires a deterministic spray of 6,100 droplets. Two temporary ink maps catch the hits. The final map takes over under the densest mist. Revisit frame 198 with the mist switched off to see the change.

### Give the steel a voice

The impact starts with a sharp noise transient and ends in damped metal tones. `steel` controls the resonances. `score` schedules the hits, air releases and fabric snaps at 48 kHz. The strongest strike lands at 2.875 seconds, exactly frame 69.

## Licences

- **Code, scripts and documentation** are available under [MIT](LICENSE). Keep the copyright and licence notice with copies and substantial portions.
- **Original artwork, film, stills and sound** are available under [CC BY 4.0](LICENSE-ART.md). You can remix them commercially with attribution. The licence page includes a credit you can copy.

## Credits

Made by [RobCape](https://github.com/RobCape) for The Lab. Built with [Bloodshot](https://github.com/anomalyco/bloodshot) by Anomaly. The film follows the native Celadon and Copper Relay examples. See [the upstream MIT notice](BLOODSHOT-LICENSE). The separate engine checkout contains its own dependency notices.
