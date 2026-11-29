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

### Second video: Rimuru's subordinates ranking

`TempestSubordinates` ranks 26 of Rimuru's subordinates weakest → strongest
(Gobta → Zegion) by their **official EP** from the light novel (Tensura wiki,
"Existence value / Known EP list"); the top banner shows which volume each
number comes from. Same engine, different dataset: `src/data/subordinates.ts`.

```bash
python3 scripts/beats.py public/music/like-flames.mp3 \
  --stages src/data/subordinates.ts --out src/data/schedule-subordinates.json \
  --drop-stage shion --anchor moss=123.0 --anchor shion=189.3 --anchor zegion=234.8
npx remotion render TempestSubordinates out/tempest-subordinates-ranking.mp4
```

### Third video: Top-10 vertical short (9:16)

`TempestTop10Short` (1080×1920, ~60 s) counts down the top 10 of the ranking
over the song's final chorus, for TikTok / YouTube Shorts. Same engine with the
portrait layout (`src/layout.ts`) and a faster pace; the bottom ~280px stays
clear for the app's captions and buttons.

```bash
python3 scripts/beats.py public/music/like-flames.mp3 \
  --stages src/data/subordinates.ts --last 10 --out src/data/schedule-top10.json \
  --start 185.7 --end 245.2 --impact-frames 48 --final-hold 3.0 \
  --drop-stage geld --anchor geld=189.3 --anchor zegion=234.8
npx remotion render TempestTop10Short out/tempest-top10-short.mp4
```

## Edit the content

| What | Where |
|---|---|
| Stages, names, power numbers, art, arc labels | `src/data/stages.ts` (Rimuru), `src/data/subordinates.ts` (ranking) |
| Per-video titles, music, intro art | `src/data/datasets.ts` |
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
