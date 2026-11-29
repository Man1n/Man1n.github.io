#!/usr/bin/env python3
"""Beat-sync the video to a song.

Detects the beats and the song's biggest "drop", then writes
src/data/schedule.json so that:
  * every bar IMPACT (flash + badge pop) lands exactly on a beat,
  * the True Demon Lord awakening hits on the drop,
  * the video ends with the song (or --duration seconds).

Usage:
  python3 scripts/beats.py public/music/track.mp3
  python3 scripts/beats.py public/music/track.mp3 --drop 62.5 --duration 180
  python3 scripts/beats.py public/music/track.mp3 --anchor awakening=123 --anchor ultimate=189.3
"""
import argparse
import json
import re
from pathlib import Path

import librosa
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FPS = 30
IMPACT_FRAMES = 18 + 54  # NORMAL_PACE in src/data/datasets.ts (riseStart + riseLen); FAST_PACE = 48
OUTRO_S = 7.0
MIN_STEP_S = 3.2


def stage_ids(path):
    src = (ROOT / path).read_text()
    return re.findall(r'id: "([^"]+)"', src)


def detect_drop(y, sr, lo, hi):
    """Largest rise in loudness (RMS, ~1s windows) between lo and hi seconds."""
    hop = 512
    rms = librosa.feature.rms(y=y, hop_length=hop)[0]
    t = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop)
    win = max(1, int(sr / hop))
    smooth = np.convolve(rms, np.ones(win) / win, mode="same")
    rise = np.zeros_like(smooth)
    rise[win:] = smooth[win:] - smooth[:-win]
    mask = (t >= lo) & (t <= hi)
    if not mask.any():
        return None
    return float(t[mask][np.argmax(rise[mask])])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--duration", type=float, help="video length in seconds (default: song length)")
    ap.add_argument("--drop", type=float, help="force the drop time in seconds")
    ap.add_argument("--intro", type=float, default=4.0, help="title card length (seconds, snapped to a beat)")
    ap.add_argument("--drop-stage", default="awakening", help="stage id that should hit on the drop")
    ap.add_argument("--stages", default="src/data/stages.ts", help="stage list file (default: Rimuru)")
    ap.add_argument("--out", default="src/data/schedule.json", help="schedule JSON to write")
    ap.add_argument("--last", type=int, help="use only the last N stages of the list (e.g. a top-10 short)")
    ap.add_argument("--start", type=float, default=0.0, help="cut the song: video starts at this song time (s)")
    ap.add_argument("--end", type=float, help="cut the song: video ends at this song time (s)")
    ap.add_argument("--impact-frames", type=int, default=IMPACT_FRAMES, help="frames from step start to impact (pace)")
    ap.add_argument("--final-hold", type=float, default=4.0, help="seconds the last stage holds before the outro")
    ap.add_argument("--anchor", action="append", metavar="STAGE=SECONDS",
                    help="pin a stage's impact to a moment in the song (repeatable); overrides --drop")
    args = ap.parse_args()

    ids = stage_ids(args.stages)
    if args.last:
        ids = ids[-args.last:]
    steps = len(ids) - 1
    y, sr = librosa.load(args.audio, sr=22050, mono=True)
    full_len = len(y) / sr
    song_len = full_len

    tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
    beats = librosa.frames_to_time(beat_frames, sr=sr)
    tempo = float(np.atleast_1d(tempo)[0])
    if len(beats) < 8:
        raise SystemExit("not enough beats detected — try --duration or another track")

    # Beat trackers often miss quiet intros/breakdowns. Extend the detected
    # beats into a steady grid (same period + phase) covering the whole song.
    # Period/phase from a least-squares fit of beat index vs time.
    p0 = float(np.median(np.diff(beats)))
    idx = np.round((beats - beats[0]) / p0)
    period, phase0 = np.polyfit(idx, beats, 1)
    k0 = np.floor(-phase0 / period)
    grid = phase0 + period * np.arange(k0, (song_len - phase0) / period + 1)
    grid = grid[(grid >= 0) & (grid <= song_len)]
    dist = np.min(np.abs(grid[:, None] - beats[None, :]), axis=1)
    beats = np.sort(np.concatenate([beats, grid[dist > period / 2]]))
    tempo = 60.0 / period

    # Optional window of the song: from here on, all times are video times.
    start = args.start
    end = min(args.end or full_len, full_len)
    beats = beats[(beats >= start) & (beats <= end)] - start
    song_len = end - start
    total_s = min(args.duration or song_len, song_len)

    def snap(t):
        return float(beats[np.argmin(np.abs(beats - t))])

    intro = snap(args.intro)
    impact_offset = args.impact_frames / FPS
    outro_start_target = total_s - OUTRO_S

    # impacts live in [first_impact, last_impact]
    first_imp = intro + impact_offset
    last_imp = outro_start_target - args.final_hold  # final stage holds before the outro

    drop_step = ids.index(args.drop_stage) - 1 if args.drop_stage in ids else None
    if args.drop is not None:
        drop = args.drop - start
    elif start == 0:
        drop = detect_drop(y, sr, total_s * 0.25, total_s * 0.85)
    else:
        drop = None

    targets = []
    anchors = {}
    for a in args.anchor or []:
        sid, sec = a.split("=")
        if sid not in ids:
            raise SystemExit(f"unknown stage id in --anchor: {sid}")
        anchors[ids.index(sid) - 1] = float(sec) - start

    if anchors:
        # piecewise-even spacing between pinned stages; a pinned final stage
        # pulls the outro earlier (it holds ~4s after its impact)
        if steps - 1 in anchors:
            last_imp = anchors[steps - 1]
        points = sorted({0: first_imp, **anchors, steps - 1: last_imp}.items())
        targets = [points[0][1]]
        for (k0, t0), (k1, t1) in zip(points, points[1:]):
            targets += list(np.linspace(t0, t1, k1 - k0 + 1))[1:]
        drop = anchors.get(drop_step) if drop_step is not None else None
    elif drop is not None and drop_step is not None and first_imp < drop < last_imp:
        drop = snap(drop)
        pre = (drop - first_imp) / max(drop_step, 1)
        n_after = steps - drop_step - 1
        if n_after > 0 and (last_imp - drop) / n_after > 1.4 * pre:
            # don't let post-drop steps drag: hold the outro chart longer instead
            last_imp = max(drop + 1.4 * pre * n_after, outro_start_target - 4.0 - 13.0)
        before = np.linspace(first_imp, drop, drop_step + 1)
        after = np.linspace(drop, last_imp, steps - drop_step)[1:]
        targets = list(before) + list(after)
    else:
        targets = list(np.linspace(first_imp, last_imp, steps))

    impacts = []
    for k, tg in enumerate(targets):
        s = snap(tg)
        if impacts and s - impacts[-1] < MIN_STEP_S:
            # push to the next beat that keeps the minimum step length
            later = beats[beats >= impacts[-1] + MIN_STEP_S]
            s = float(later[0]) if len(later) else impacts[-1] + MIN_STEP_S
        impacts.append(s)

    step_starts = [round((imp - impact_offset) * FPS) for imp in impacts]
    outro_start = round((impacts[-1] + args.final_hold) * FPS)
    total = max(round(total_s * FPS), outro_start + round(4 * FPS))
    schedule = {
        "intro": step_starts[0],
        "stepStarts": step_starts,
        "outroStart": outro_start,
        "total": total,
        **({"musicOffset": round(start, 3)} if start else {}),
        "_meta": {
            "audio": str(args.audio),
            "tempo_bpm": round(tempo, 1),
            "drop_seconds": round(drop + start, 2) if drop is not None else None,
            "drop_stage": args.drop_stage,
        },
    }
    out = ROOT / args.out
    out.write_text(json.dumps(schedule, indent=2) + "\n")
    lens = np.diff(step_starts + [outro_start]) / FPS
    print(f"tempo ≈ {tempo:.1f} BPM, {len(beats)} beats, song {song_len:.1f}s, video {total / FPS:.1f}s")
    print(f"drop at {drop + start:.2f}s (song time) → stage '{args.drop_stage}'" if drop is not None else "no drop used")
    print(f"step length: min {lens.min():.1f}s, max {lens.max():.1f}s → wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
