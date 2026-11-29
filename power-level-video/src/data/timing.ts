import { STAGES } from "./stages";
import scheduleOverride from "./schedule.json";

export const FPS = 30;

// One "step" = stage[i-1] (left) vs stage[i] (right).
export const STEP_COUNT = STAGES.length - 1;

// Inside a step (frames, relative to the step start)
export const TRANS = 18; // characters / bars slide into place
export const RISE_START = 18; // right bar starts climbing
export const RISE_LEN = 54; // climb + count-up duration
export const IMPACT = RISE_START + RISE_LEN; // flash, shake, badge pop

export type Schedule = {
  intro: number; // frames of the title card
  stepStarts: number[]; // absolute frame each step starts
  outroStart: number;
  total: number;
};

/**
 * Default: evenly spaced steps. `scripts/beats.py` can write
 * src/data/schedule.json with beat-snapped stepStarts for a given song;
 * when that file has a matching number of steps it wins.
 */
const buildDefault = (): Schedule => {
  const intro = 4 * FPS;
  const step = 8 * FPS;
  const stepStarts = Array.from({ length: STEP_COUNT }, (_, i) => intro + i * step);
  const outroStart = intro + STEP_COUNT * step;
  return { intro, stepStarts, outroStart, total: outroStart + 7 * FPS };
};

const override = scheduleOverride as Partial<Schedule>;

export const SCHEDULE: Schedule =
  override.stepStarts && override.stepStarts.length === STEP_COUNT && override.total
    ? (override as Schedule)
    : buildDefault();

export const stepLength = (i: number) =>
  (i + 1 < STEP_COUNT ? SCHEDULE.stepStarts[i + 1] : SCHEDULE.outroStart) - SCHEDULE.stepStarts[i];
