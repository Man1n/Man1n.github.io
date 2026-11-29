import React from "react";
import { LABEL_FONT } from "../fonts";
import { TIERS, type TierId } from "../data/tiers";
import { useLayout } from "../data/datasets";

// Slanted plate under each bar, like the "LEGEND LEVEL" plates in the reference.
export const TierBadge: React.FC<{
  x: number; // left edge of the bar it belongs to
  tier: TierId;
  pop: number; // 0..1 scale-in
  opacity?: number;
}> = ({ x, tier, pop, opacity = 1 }) => {
  const t = TIERS[tier];
  const { barW: BAR_W, baseline: BASELINE, badgeScale: k } = useLayout();
  const w = BAR_W + 26;
  const long = t.label.length + t.accent.length > 13;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 13,
        top: BASELINE + 14,
        width: w,
        height: 170 * k,
        opacity: opacity * Math.min(1, pop * 1.4),
        transform: `scale(${0.6 + 0.4 * pop})`,
        transformOrigin: "50% 0%",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(7% 0, 100% 0, 93% 100%, 0 100%)",
          background: `linear-gradient(160deg, ${t.badgeFrom} 0%, ${t.badgeTo} 100%)`,
          boxShadow: `0 0 0 3px ${t.glow}`,
        }}
      />
      {/* coloured top rim */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 8,
          background: `linear-gradient(90deg, ${t.barTop}, ${t.glow}, ${t.barTop})`,
          clipPath: "polygon(7% 0, 100% 0, 99.5% 100%, 6.5% 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: LABEL_FONT,
          fontStyle: "italic",
          fontWeight: 900,
          lineHeight: 0.95,
          textTransform: "uppercase",
          textAlign: "center",
          WebkitTextStroke: "2px #000",
          paintOrder: "stroke fill",
          textShadow: `0 0 16px ${t.glow}, 0 3px 0 #000`,
        }}
      >
        <span style={{ color: "white", fontSize: (long ? 40 : 50) * k }}>{t.label}</span>
        <span style={{ color: t.glow, fontSize: (long ? 48 : 58) * k }}>{t.accent}</span>
      </div>
    </div>
  );
};
