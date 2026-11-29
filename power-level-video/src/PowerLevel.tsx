import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Background } from "./components/Background";
import { Character, LEFT_X, RIGHT_X } from "./components/Character";
import { ArcBanner, ChangeCallout, NamePlate } from "./components/Hud";
import { Intro } from "./components/Intro";
import { Outro } from "./components/Outro";
import { BAR_W, BASELINE, MAX_BAR_H, PowerBar } from "./components/PowerBar";
import { TierBadge } from "./components/TierBadge";
import { MUSIC_FILE, MUSIC_OFFSET_SECONDS } from "./data/config";
import { STAGES } from "./data/stages";
import { TIERS } from "./data/tiers";
import {
  FPS,
  IMPACT,
  RISE_LEN,
  RISE_START,
  SCHEDULE,
  STEP_COUNT,
  TRANS,
  stepLength,
} from "./data/timing";

const LEFT_BAR_X = 960 - 15 - BAR_W;
const RIGHT_BAR_X = 960 + 15;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const currentStep = (frame: number) => {
  let i = 0;
  while (i + 1 < STEP_COUNT && frame >= SCHEDULE.stepStarts[i + 1]) i++;
  return i;
};

const Step: React.FC<{ i: number; f: number; frame: number }> = ({ i, f, frame }) => {
  const L = STAGES[i];
  const R = STAGES[i + 1];
  const O = i > 0 ? STAGES[i - 1] : null; // outgoing (previous left)
  const len = stepLength(i);

  const t = interpolate(f, [0, TRANS], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const riseP = interpolate(f, [RISE_START, RISE_START + RISE_LEN], [0, 1], clamp);
  // The infinite finale climbs through orders of magnitude (log scale),
  // every other stage counts up with an ease-out.
  const cur = R.infinite
    ? riseP <= 0
      ? 0
      : L.value * Math.pow(R.value / L.value, Math.pow(riseP, 1.6))
    : R.value * Easing.out(Easing.cubic)(riseP);

  // Height normalisation: the taller of the two bars is always full height,
  // so the left bar visibly shrinks when the new stage overtakes it.
  const prevScale = O ? Math.max(O.value, L.value) : L.value;
  const scaleRef =
    f < TRANS ? prevScale + (L.value - prevScale) * t : Math.max(L.value, cur);
  const hOf = (v: number) => (v / scaleRef) * MAX_BAR_H;

  // impact
  const sinceImpact = f - IMPACT;
  const dip = R.value < L.value;
  const big = R.infinite || R.value / L.value >= 10;
  const flash =
    sinceImpact >= 0
      ? interpolate(sinceImpact, [0, R.infinite ? 24 : 10], [dip ? 0.35 : R.infinite ? 0.95 : big ? 0.7 : 0.5, 0], clamp)
      : 0;
  const shakeAmp = interpolate(sinceImpact, [0, R.infinite ? 40 : 16], [dip ? 22 : big ? 26 : 14, 0], clamp);
  const shakeX = sinceImpact >= 0 ? Math.sin(sinceImpact * 2.7) * shakeAmp : 0;
  const shakeY = sinceImpact >= 0 ? Math.cos(sinceImpact * 3.1) * shakeAmp * 0.6 : 0;
  const pop = spring({ frame: sinceImpact + 3, fps: FPS, config: { damping: 10, stiffness: 160 } });
  const bump = interpolate(sinceImpact, [0, 4, 18], [0, 1, 0], clamp);
  const glow = interpolate(sinceImpact, [0, 20], [1, 0.15], clamp) * (sinceImpact >= 0 ? 1 : 0);
  const exit = interpolate(f, [len - 6, len], [1, 0.0], clamp);

  // positions
  const movingX = O ? RIGHT_X + (LEFT_X - RIGHT_X) * t : -500 + (LEFT_X + 500) * t;
  const incomingX = 2450 + (RIGHT_X - 2450) * t;
  const leftBarX = O ? RIGHT_BAR_X + (LEFT_BAR_X - RIGHT_BAR_X) * t : LEFT_BAR_X;

  return (
    <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
      {/* diagonal side panels in tier colours */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(0 0, 30% 0, 22% 100%, 0 100%)",
          background: `linear-gradient(160deg, ${TIERS[L.tier].glow}55, transparent 75%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(70% 0, 100% 0, 100% 100%, 78% 100%)",
          background: `linear-gradient(200deg, ${TIERS[R.tier].glow}55, transparent 75%)`,
          opacity: t,
        }}
      />

      {/* outgoing character + bar */}
      {O ? (
        <>
          <Character stage={O} x={LEFT_X - 700 * t} frame={frame} opacity={1 - t} dim={0.3} />
          <PowerBar x={LEFT_BAR_X} height={hOf(O.value) * (1 - t)} value={O.value} tier={O.tier} opacity={1 - t} />
        </>
      ) : null}

      <Character stage={L} x={movingX} frame={frame} dim={0.12} />
      <Character stage={R} x={incomingX} frame={frame} bump={bump} />

      <PowerBar x={leftBarX} height={hOf(L.value)} value={L.value} tier={L.tier} opacity={O ? 1 : t} />
      {f >= RISE_START ? (
        <PowerBar
          x={RIGHT_BAR_X}
          height={hOf(cur)}
          value={cur}
          tier={R.tier}
          glow={glow}
          display={R.infinite && sinceImpact >= 0 ? "∞" : undefined}
        />
      ) : null}

      <TierBadge x={leftBarX} tier={L.tier} pop={1} opacity={O ? 1 : t} />
      <TierBadge x={RIGHT_BAR_X} tier={R.tier} pop={sinceImpact >= -3 ? pop : 0} />

      <ChangeCallout
        from={L.value}
        to={R.value}
        infinite={R.infinite}
        x={RIGHT_BAR_X + BAR_W / 2}
        y={BASELINE - hOf(cur) - (hOf(cur) < 170 ? 110 : 0)}
        progress={interpolate(sinceImpact, [0, 12], [0, 1], clamp) * exit}
      />

      <NamePlate stage={L} index={i} side="left" opacity={1} slide={0} />
      <NamePlate stage={R} index={i + 1} side="right" opacity={t} slide={(1 - t) * 80} />
      <ArcBanner arc={R.arc} opacity={t} />

      <AbsoluteFill
        style={{
          background: dip ? "#ff2a2a" : TIERS[R.tier].glow,
          opacity: flash,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

export const PowerLevel: React.FC = () => {
  const frame = useCurrentFrame();
  const inIntro = frame < SCHEDULE.intro;
  const inOutro = frame >= SCHEDULE.outroStart;
  const i = currentStep(Math.max(frame, SCHEDULE.intro));
  const f = frame - SCHEDULE.stepStarts[i];

  const scene = inIntro ? STAGES[1].scene : STAGES[i + 1].scene;
  const prevScene = inIntro ? null : STAGES[Math.max(i, 1)].scene;
  const mix = interpolate(f, [0, 20], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Background
        scene={inOutro ? STAGES[STAGES.length - 1].scene : scene}
        prevScene={inOutro ? null : prevScene}
        mix={mix}
        frame={frame}
      />
      {!inIntro ? (
        <AbsoluteFill
          style={{
            opacity: inOutro ? interpolate(frame - SCHEDULE.outroStart, [0, 14], [1, 0], clamp) : 1,
          }}
        >
          <Step i={i} f={inOutro ? stepLength(i) - 1 : f} frame={frame} />
        </AbsoluteFill>
      ) : null}
      {inIntro || frame < SCHEDULE.intro + 1 ? <Intro frame={frame} length={SCHEDULE.intro} /> : null}
      {inOutro ? <Outro frame={frame - SCHEDULE.outroStart} /> : null}
      {MUSIC_FILE ? (
        <Audio src={staticFile(MUSIC_FILE)} trimBefore={Math.round(MUSIC_OFFSET_SECONDS * FPS)} />
      ) : null}
    </AbsoluteFill>
  );
};
