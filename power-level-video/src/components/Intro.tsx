import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { LABEL_FONT, NUMBER_FONT } from "../fonts";
import { useDataset } from "../data/datasets";
import { FPS } from "../data/timing";

export const Intro: React.FC<{ frame: number; length: number }> = ({ frame, length }) => {
  const { title: TITLE, subtitle: SUBTITLE, tagline: TAGLINE, intro } = useDataset();
  const slam = spring({ frame: frame - 4, fps: FPS, config: { damping: 11, stiffness: 140 } });
  const sub = spring({ frame: frame - 16, fps: FPS, config: { damping: 14 } });
  const tag = interpolate(frame, [30, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(frame, [length - 12, length], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slimeIn = interpolate(frame, [0, 22], [-500, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.6)) });
  const lordIn = interpolate(frame, [8, 30], [500, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
      <Img
        src={staticFile(`characters/${intro.left}`)}
        style={{
          position: "absolute",
          left: 120 + slimeIn,
          top: 920 - intro.leftHeight + Math.abs(Math.sin(frame / 7)) * -40,
          height: intro.leftHeight,
          filter: "drop-shadow(0 0 24px #5fe6ff)",
        }}
      />
      <Img
        src={staticFile(`characters/${intro.right}`)}
        style={{
          position: "absolute",
          right: 40 - lordIn,
          bottom: -60,
          height: intro.rightHeight,
          filter: "drop-shadow(0 0 30px #c46bff) brightness(0.9)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 300,
          width: "100%",
          textAlign: "center",
          fontFamily: NUMBER_FONT,
          fontSize: TITLE.length > 16 ? 136 : 170,
          lineHeight: 1,
          color: "white",
          WebkitTextStroke: "5px #000",
          paintOrder: "stroke fill",
          textShadow: "0 0 40px #5fe6ff, 0 8px 0 #000",
          transform: `scale(${2.2 - 1.2 * slam})`,
          opacity: Math.min(1, slam * 1.5),
        }}
      >
        {TITLE}
      </div>
      <div
        style={{
          position: "absolute",
          top: 490,
          width: "100%",
          textAlign: "center",
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 900,
          fontSize: 120,
          letterSpacing: 6,
          background: "linear-gradient(180deg, #fff6b0 0%, #ffc400 55%, #ff7a00 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: "drop-shadow(0 6px 0 #000) drop-shadow(0 0 22px rgba(255,170,0,0.6))",
          transform: `translateY(${(1 - sub) * 60}px)`,
          opacity: sub,
        }}
      >
        {SUBTITLE}
      </div>
      <div
        style={{
          position: "absolute",
          top: 650,
          width: "100%",
          textAlign: "center",
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 800,
          fontSize: 44,
          color: "white",
          WebkitTextStroke: "2px #000",
          paintOrder: "stroke fill",
          opacity: tag,
        }}
      >
        {TAGLINE}
      </div>
    </AbsoluteFill>
  );
};
