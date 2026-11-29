import React from "react";

// Bold outlined symbols drawn as SVG (the bundled fonts have no ∞ / → glyphs).

const lemniscate = (w: number, h: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    const x = Math.cos(t) / d; // -1..1
    const y = (Math.sin(t) * Math.cos(t)) / d; // ~-0.35..0.35
    pts.push(`${(w / 2 + x * w * 0.42).toFixed(1)},${(h / 2 + y * h * 1.25).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

export const InfinitySymbol: React.FC<{ size: number; color?: string; outline?: string }> = ({
  size,
  color = "#ffffff",
  outline = "#111111",
}) => {
  const w = size * 1.9;
  const h = size * 0.9;
  const d = lemniscate(w, h);
  return (
    <svg width={w} height={h} style={{ display: "inline-block", verticalAlign: "middle", overflow: "visible" }}>
      <path d={d} fill="none" stroke={outline} strokeWidth={size * 0.28} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={size * 0.17} strokeLinejoin="round" />
    </svg>
  );
};

export const ArrowSymbol: React.FC<{ size: number; color?: string; outline?: string }> = ({
  size,
  color = "#ffffff",
  outline = "#000000",
}) => {
  const w = size * 1.1;
  const h = size * 0.7;
  const d = `M ${w * 0.05} ${h * 0.5} H ${w * 0.8} M ${w * 0.55} ${h * 0.15} L ${w * 0.9} ${h * 0.5} L ${w * 0.55} ${h * 0.85}`;
  return (
    <svg width={w} height={h} style={{ display: "inline-block", verticalAlign: "middle", margin: `0 ${size * 0.25}px`, overflow: "visible" }}>
      <path d={d} fill="none" stroke={outline} strokeWidth={size * 0.22} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={size * 0.12} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
