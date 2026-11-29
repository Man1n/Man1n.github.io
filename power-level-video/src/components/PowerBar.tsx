import React from "react";
import { NUMBER_FONT } from "../fonts";
import { TIERS, type TierId } from "../data/tiers";
import { InfinitySymbol } from "./Symbols";
import { useLayout } from "../data/datasets";

export const formatPower = (n: number) => Math.round(n).toLocaleString("en-US");

export const PowerBar: React.FC<{
  x: number; // left edge
  height: number;
  value: number; // number shown
  tier: TierId;
  opacity?: number;
  glow?: number; // 0..1 extra glow (impact)
  suffix?: string; // e.g. "+" for lower bounds
  infinity?: boolean; // draw ∞ instead of the number
}> = ({ x, height, value, tier, opacity = 1, glow = 0, suffix = "", infinity = false }) => {
  const t = TIERS[tier];
  const { baseline: BASELINE, barW: BAR_W, numberMaxFont } = useLayout();
  const h = Math.max(0, height);
  const text = formatPower(value) + suffix;
  // Long numbers may overhang the bar a little (Anton is ~0.47em per glyph).
  const fontSize = infinity ? numberMaxFont * 2.15 : Math.min(numberMaxFont, (BAR_W + 50) / (text.length * 0.47));
  const inside = h > fontSize * 1.9;
  const textTop = inside
    ? BASELINE - h + Math.min(Math.max(h * 0.33, 34), 250) - fontSize / 2
    : BASELINE - h - fontSize * 1.25;

  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity }}>
      {/* glow behind */}
      <div
        style={{
          position: "absolute",
          left: x - 20,
          top: BASELINE - h - 20,
          width: BAR_W + 40,
          height: h + 20,
          background: t.glow,
          filter: `blur(${28 + glow * 30}px)`,
          opacity: 0.35 + glow * 0.5,
        }}
      />
      {/* bar */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: BASELINE - h,
          width: BAR_W,
          height: h,
          background: `linear-gradient(180deg, ${t.barTop} 0%, ${t.barBottom} 100%)`,
          boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.85), 0 10px 30px rgba(0,0,0,0.45)",
          overflow: "hidden",
        }}
      >
        {/* glossy highlight */}
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 0,
            width: 34,
            height: "100%",
            background: "linear-gradient(90deg, rgba(255,255,255,0.45), rgba(255,255,255,0))",
          }}
        />
      </div>
      {/* number */}
      <div
        style={{
          position: "absolute",
          left: x - 40,
          width: BAR_W + 80,
          top: textTop,
          textAlign: "center",
          fontFamily: NUMBER_FONT,
          fontSize,
          lineHeight: 1,
          color: "white",
          WebkitTextStroke: "3px #111",
          paintOrder: "stroke fill",
          textShadow: "0 4px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.5)",
          letterSpacing: 1,
        }}
      >
        {infinity ? <InfinitySymbol size={fontSize * 0.68} /> : text}
      </div>
    </div>
  );
};
