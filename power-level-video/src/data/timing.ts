export const FPS = 30;

// Inside a step (frames, relative to the step start). One "step" shows
// stage[i] (left) against stage[i+1] (right).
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
 * Default: evenly spaced 8-second steps. `scripts/beats.py` writes a
 * beat-snapped schedule JSON for a song; when it has a matching number of
 * steps it wins.
 */
export const resolveSchedule = (stepCount: number, override: Partial<Schedule>): Schedule => {
  if (override.stepStarts && override.stepStarts.length === stepCount && override.total) {
    return override as Schedule;
  }
  const intro = 4 * FPS;
  const step = 8 * FPS;
  const stepStarts = Array.from({ length: stepCount }, (_, i) => intro + i * step);
  const outroStart = intro + stepCount * step;
  return { intro, stepStarts, outroStart, total: outroStart + 7 * FPS };
};

export const stepLength = (schedule: Schedule, i: number) =>
  (i + 1 < schedule.stepStarts.length ? schedule.stepStarts[i + 1] : schedule.outroStart) -
  schedule.stepStarts[i];
