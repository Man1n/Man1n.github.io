# Rimuru Tempest — Power Levels (Manga + Light Novel)

A 1080p power-level comparison video built with [Remotion](https://remotion.dev),
styled after "NARUTO vs BORUTO Power Levels" (NinjaScale): tall glossy bars with
counting numbers, slanted tier badges, character cut-outs on both sides.

Each step compares Rimuru's **previous stage (left)** with the **next stage
(right)**: 30 stages from Satoru Mikami through the manga (Ch. 1 → 146) and on
through the light novel to its final volume 23, where Rimuru absorbs Luvelgé
(Ivaragé fused with Veldanava and Lucia) and the last bar counts up to ∞.
The bar for the new stage climbs, the number counts up, the screen flashes on
impact, and the old stage's bar shrinks once it is overtaken.

## Edit the content

| What | Where |
|---|---|
| Stages, names, power numbers, art, arc labels | `src/data/stages.ts` |
| Tier badges (colours / wording) | `src/data/tiers.ts` |
| Title text, music file, music offset | `src/data/config.ts` |
| Pacing (frames per step, impact timing) | `src/data/timing.ts` |
| Arc backgrounds (procedural SVG) | `src/components/Background.tsx` |

## Build it

```bash
npm install
python3 scripts/fetch_art.py            # downloads the character cut-outs (not committed)

# music: put the track in public/music/ and set MUSIC_FILE in src/data/config.ts
python3 scripts/beats.py public/music/track.mp3   # beat-sync: impacts on beats,
                                                  # True Demon Lord awakening on the drop

# the committed schedule.json was made for "Like Flames" (MindaRyn) with:
python3 scripts/beats.py public/music/like-flames.mp3 \
  --anchor awakening=123.0 --anchor ultimate=189.3 --anchor creator=234.5

npm run dev                              # preview in Remotion Studio
npx remotion render RimuruPowerLevels out/rimuru-power-levels.mp4
```

`scripts/beats.py` options: `--drop 62.5` to force the drop time,
`--duration 180` to cut the video shorter than the song,
`--drop-stage <id>` to land a different stage on the drop,
`--anchor <stage-id>=<seconds>` (repeatable) to pin any stages to moments in the song.
Delete the contents of `src/data/schedule.json` (leave `{}`) to go back to
evenly spaced 8-second steps.

In a container without a desktop Chrome, point Remotion at a headless shell:
`REMOTION_CHROME=/path/to/chrome-headless-shell npx remotion render …`

## Notes

- Power numbers are a fan scale (exponential growth with story dips),
  not official figures. Tier names use Tensura's in-world rank/threat classes.
- Character art belongs to its owners and is fetched from the Tensura fan wiki
  at build time rather than stored in this repo. Fonts (Anton, Exo 2) are SIL OFL.
