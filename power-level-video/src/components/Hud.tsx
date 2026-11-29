import React from "react";
import { LABEL_FONT, NUMBER_FONT } from "../fonts";
import type { Stage } from "../data/stages";
import { TIERS } from "../data/tiers";
import { useDataset, useLayout } from "../data/datasets";
import { InfinitySymbol } from "./Symbols";

export const NamePlate: React.FC<{
  stage: Stage;
  index: number;
  side: "left" | "right";
  opacity: number;
  slide: number; // px offset while entering
}> = ({ stage, index, side, opacity, slide }) => {
  const t = TIERS[stage.tier];
  const { stages, labelStyle } = useDataset();
  const lay = useLayout();
  const left = side === "left";
  const k = lay.plateFont / 64; // font scale vs. the 16:9 layout
  const label =
    labelStyle === "rank"
      ? `RANK #${stages.length - index}`
      : index === 0
        ? "START"
        : `STAGE ${String(index).padStart(2, "0")}`;
  return (
    <div
      style={{
        position: "absolute",
        top: lay.plateTop,
        // 16:9: hug the screen edges; 9:16: centred over each column
        left: lay.portrait ? (left ? lay.leftX : lay.rightX) - lay.plateWidth / 2 : left ? 54 : undefined,
        right: lay.portrait ? undefined : left ? undefined : 54,
        width: lay.plateWidth,
        textAlign: lay.portrait ? "center" : left ? "left" : "right",
        opacity,
        transform: `translateX(${left ? -slide : slide}px)`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "4px 16px",
          background: t.glow,
          color: "#111",
          fontFamily: LABEL_FONT,
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 26 * k,
          letterSpacing: 2,
          clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: NUMBER_FONT,
          fontSize: (stage.name.length > 22 ? 46 : stage.name.length > 18 ? 54 : 64) * k,
          lineHeight: 1.05,
          color: "white",
          WebkitTextStroke: "3px #000",
          paintOrder: "stroke fill",
          textShadow: `0 0 20px ${t.glow}, 0 4px 0 #000`,
          textTransform: "uppercase",
          marginTop: 6,
        }}
      >
        {stage.name}
      </div>
      <div
        style={{
          fontFamily: LABEL_FONT,
          fontWeight: 800,
          fontStyle: "italic",
          fontSize: (stage.detail.length > 36 ? 23 : 28) * (lay.portrait ? 0.82 : 1),
          color: "#f2f2f2",
          WebkitTextStroke: "1.5px #000",
          paintOrder: "stroke fill",
          textShadow: "0 2px 0 #000",
        }}
      >
        {stage.detail}
      </div>
    </div>
  );
};

export const ArcBanner: React.FC<{ arc: string; opacity: number }> = ({ arc, opacity }) => {
  const lay = useLayout();
  return (
  <div
    style={{
      position: "absolute",
      top: lay.arcTop,
      left: lay.portrait ? 0 : 660,
      width: lay.portrait ? lay.width : 600,
      display: "flex",
      justifyContent: "center",
      opacity,
    }}
  >
    <div
      style={{
        padding: "8px 26px",
        background: "rgba(0,0,0,0.6)",
        border: "2px solid rgba(255,255,255,0.75)",
        borderRadius: 999,
        color: "white",
        fontFamily: LABEL_FONT,
        fontWeight: 900,
        fontStyle: "italic",
        fontSize: 26,
        letterSpacing: 2,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {arc}
    </div>
  </div>
  );
};

export const ChangeCallout: React.FC<{
  from: number;
  to: number;
  x: number; // centre x
  y: number; // bottom y
  progress: number; // 0..1 pop
  infinite?: boolean;
}> = ({ from, to, x, y, progress, infinite }) => {
  const lay = useLayout();
  if (progress <= 0) return null;
  const up = to >= from;
  const ratio = to / from;
  const text = infinite
    ? "▲"
    : up
    ? ratio >= 2
      ? `▲ ×${ratio >= 100 ? Math.round(ratio).toLocaleString("en-US") : ratio.toFixed(1)}`
      : `▲ +${Math.round((ratio - 1) * 100)}%`
    : `▼ −${Math.round((1 - ratio) * 100)}%`;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 200,
        width: 400,
        top: y - 70 - progress * 18,
        textAlign: "center",
        fontFamily: NUMBER_FONT,
        fontSize: lay.calloutFont,
        color: up ? "#7dff8a" : "#ff5a5a",
        WebkitTextStroke: "3px #000",
        paintOrder: "stroke fill",
        textShadow: "0 4px 0 #000",
        opacity: Math.min(1, progress * 2),
        transform: `scale(${0.7 + 0.3 * Math.min(1, progress * 1.5)})`,
      }}
    >
      {text}
      {infinite ? (
        <span style={{ marginLeft: 12 }}>
          <InfinitySymbol size={50} color="#7dff8a" outline="#000" />
        </span>
      ) : null}
    </div>
  );
};

// Fixed title line for vertical shorts (viewers often join mid-video).
export const Header: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => {
  const lay = useLayout();
  return (
    <div
      style={{
        position: "absolute",
        top: 46,
        width: lay.width,
        textAlign: "center",
        fontFamily: NUMBER_FONT,
        fontSize: Math.min(70, (lay.width - 80) / (text.length * 0.47)),
        color: "white",
        WebkitTextStroke: "3px #000",
        paintOrder: "stroke fill",
        textShadow: "0 0 24px #ffb347, 0 4px 0 #000",
        opacity,
      }}
    >
      {text}
    </div>
  );
};
