import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { LABEL_FONT, NUMBER_FONT } from "../fonts";
import { useDataset, useLayout } from "../data/datasets";
import { TIERS } from "../data/tiers";
import { FPS } from "../data/timing";
import { formatPower } from "./PowerBar";
import { ArrowSymbol, InfinitySymbol } from "./Symbols";

// Final card: every stage on a log-scale strip, then the total growth.
export const Outro: React.FC<{ frame: number }> = ({ frame }) => {
  const { stages: STAGES, outroHeadline: OUTRO_HEADLINE, songCredit: SONG_CREDIT } = useDataset();
  const lay = useLayout();
  const P = lay.portrait;
  const top0 = P ? 300 : 60; // headline block
  const fadeIn = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  const firstStage = STAGES[0];
  const first = firstStage.value;
  const lastStage = STAGES[STAGES.length - 1];
  const last = lastStage.value;
  const lastText = lastStage.infinite ? "infinite" : formatPower(last) + (lastStage.plus ? "+" : "");
  const maxLog = Math.log10(last);
  // log axis starts one decade below the smallest value so differences show
  const baseLog = Math.floor(Math.log10(Math.min(...STAGES.map((x) => x.value)))) - 1;
  const chartL = P ? 70 : 160;
  const chartW = P ? lay.width - 140 : 1600;
  const colW = chartW / STAGES.length;
  const chartBottom = P ? 1560 : 1010;
  const chartH = P ? 700 : 420;
  const head = spring({ frame: frame - 6, fps: FPS, config: { damping: 12 } });
  const total = interpolate(frame, [70, 120], [0, last / first], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />
      <div
        style={{
          position: "absolute",
          top: top0,
          width: "100%",
          textAlign: "center",
          fontFamily: NUMBER_FONT,
          fontSize: P ? 84 : 96,
          color: "white",
          WebkitTextStroke: "4px #000",
          paintOrder: "stroke fill",
          textShadow: "0 0 30px #7af4ff, 0 6px 0 #000",
          transform: `scale(${0.6 + 0.4 * head})`,
          opacity: head,
        }}
      >
        {OUTRO_HEADLINE.split("→").map((part, k) => (
          <React.Fragment key={k}>
            {k > 0 ? <ArrowSymbol size={80} color="#ffffff" /> : null}
            {part.trim()}
          </React.Fragment>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: top0 + (P ? 115 : 130),
          width: "100%",
          textAlign: "center",
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 900,
          fontSize: 60,
          color: "#7dff8a",
          WebkitTextStroke: "2.5px #000",
          paintOrder: "stroke fill",
          opacity: interpolate(frame, [66, 76], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        ▲{" "}
        {lastStage.infinite && frame >= 120 ? (
          <InfinitySymbol size={46} color="#7dff8a" outline="#000" />
        ) : (
          `×${formatPower(total)}`
        )}{" "}
        POWER
      </div>
      <div
        style={{
          position: "absolute",
          top: top0 + (P ? 190 : 210),
          left: P ? 50 : 0,
          width: P ? lay.width - 100 : "100%",
          textAlign: "center",
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 800,
          fontSize: P ? 30 : 32,
          color: "#e8e8e8",
          WebkitTextStroke: "1.5px #000",
          paintOrder: "stroke fill",
          opacity: interpolate(frame, [80, 92], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        from {firstStage.name} ({formatPower(first)}) to {lastStage.name} ({lastText}) · bars on log scale
      </div>
      {STAGES.map((s, i) => {
        const appear = interpolate(frame, [10 + i * 2.2, 22 + i * 2.2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const h = ((Math.log10(s.value) - baseLog) / (maxLog - baseLog)) * chartH * appear;
        const t = TIERS[s.tier];
        const x = chartL + i * colW;
        return (
          <React.Fragment key={s.id}>
            <div
              style={{
                position: "absolute",
                left: x + 6,
                top: chartBottom - h,
                width: colW - 12,
                height: h,
                background: `linear-gradient(180deg, ${t.barTop}, ${t.barBottom})`,
                boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.8)",
              }}
            />
            <Img
              src={staticFile(`characters/${s.image}`)}
              style={{
                position: "absolute",
                left: x + colW / 2 - Math.min(colW, 90) / 2,
                top: chartBottom - h - Math.min(colW, 90) - 6,
                width: Math.min(colW, 90),
                height: Math.min(colW, 90),
                objectFit: "contain",
                opacity: appear,
                filter: "drop-shadow(0 2px 3px #000)",
              }}
            />
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: "absolute",
          right: P ? undefined : 40,
          left: P ? 0 : undefined,
          width: P ? lay.width : undefined,
          textAlign: P ? "center" : undefined,
          bottom: P ? 300 : 22,
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 800,
          fontSize: 22,
          color: "rgba(255,255,255,0.75)",
          opacity: interpolate(frame, [100, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        {SONG_CREDIT}
      </div>
    </AbsoluteFill>
  );
};
