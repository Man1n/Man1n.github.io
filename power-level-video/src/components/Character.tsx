import React from "react";
import { Img, staticFile } from "remotion";
import type { Stage } from "../data/stages";
import { TIERS } from "../data/tiers";

export const LEFT_X = 330; // character centre x
export const RIGHT_X = 1590;
const BASE_H = 900;

export const Character: React.FC<{
  stage: Stage;
  x: number;
  frame: number;
  opacity?: number;
  bump?: number; // 0..1 impact scale bump
  dim?: number; // 0..1 darken
}> = ({ stage, x, frame, opacity = 1, bump = 0, dim = 0 }) => {
  const s = stage.scale ?? 1;
  const small = s < 0.9;
  const h = BASE_H * s;
  const bottom = small ? 905 : 1100;
  const float = Math.sin(frame / 22 + x) * (small ? 10 : 5);
  const glow = TIERS[stage.tier].glow;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: bottom - h + float,
        height: h,
        transform: `translateX(-50%) scale(${1 + bump * 0.07})`,
        transformOrigin: "50% 100%",
        opacity,
      }}
    >
      <Img
        src={staticFile(`characters/${stage.image}`)}
        style={{
          height: h,
          width: "auto",
          maxWidth: 600,
          objectFit: "contain",
          filter: `drop-shadow(0 0 ${14 + bump * 26}px ${glow}) drop-shadow(0 18px 18px rgba(0,0,0,0.55)) brightness(${1 - dim * 0.25})`,
        }}
      />
    </div>
  );
};
