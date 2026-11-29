import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import { useLayout } from "../data/datasets";

export type SceneId =
  | "cave"
  | "forest"
  | "fire"
  | "war"
  | "city"
  | "church"
  | "massacre"
  | "demon"
  | "storm"
  | "walpurgis"
  | "festival"
  | "council"
  | "chronoa"
  | "empire"
  | "dragon"
  | "void"
  | "heaven"
  | "spacetime"
  | "cosmos"
  | "genesis";

type ParticleKind = "sparkle" | "ember" | "ash" | "rain" | "firefly" | "star";

type SceneDef = {
  sky: [string, string, string];
  rays: string; // colour of the rotating god-rays
  particle: ParticleKind;
  particleColor: string;
  Silhouette: React.FC<{ frame: number }>;
};

const W = 1920;
const H = 1080;

/* ---------- silhouettes (pure SVG, original artwork) ---------- */

const Crystals: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 0.55 + 0.25 * Math.sin(frame / 18);
  const shard = (x: number, h: number, w: number, tilt: number, k: number) => (
    <polygon
      key={k}
      points={`${x},${H} ${x + w / 2 + tilt},${H - h} ${x + w},${H}`}
      fill="url(#crystal)"
      opacity={0.75}
    />
  );
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="crystal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ff6ff" stopOpacity={pulse} />
          <stop offset="1" stopColor="#0a3a52" stopOpacity={0.9} />
        </linearGradient>
      </defs>
      {/* stalactites */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = i * 115 + random(`st${i}`) * 40;
        const h = 60 + random(`sth${i}`) * 170;
        return (
          <polygon
            key={`s${i}`}
            points={`${x},0 ${x + 30},${h} ${x + 70},0`}
            fill="#031019"
          />
        );
      })}
      {shard(20, 420, 140, -20, 1)}
      {shard(120, 300, 120, 15, 2)}
      {shard(230, 520, 160, -10, 3)}
      {shard(1580, 480, 150, 10, 4)}
      {shard(1700, 330, 130, -15, 5)}
      {shard(1790, 560, 150, 5, 6)}
      <rect x={0} y={H - 60} width={W} height={60} fill="#020a10" />
    </svg>
  );
};

const Forest: React.FC = () => {
  const tree = (x: number, h: number, c: string, k: string) => (
    <polygon
      key={k}
      points={`${x},${H} ${x + 60},${H - h} ${x + 120},${H}`}
      fill={c}
    />
  );
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {Array.from({ length: 22 }).map((_, i) =>
        tree(i * 92 - 40, 380 + random(`f1${i}`) * 220, "#123a22", `a${i}`),
      )}
      <rect x={0} y={H - 340} width={W} height={120} fill="#bfe8c6" opacity={0.07} />
      {Array.from({ length: 16 }).map((_, i) =>
        tree(i * 130 - 60, 260 + random(`f2${i}`) * 200, "#08210f", `b${i}`),
      )}
      <rect x={0} y={H - 70} width={W} height={70} fill="#051408" />
    </svg>
  );
};

const Ruins: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 14 }).map((_, i) => {
      const x = i * 145 + random(`r${i}`) * 50;
      const h = 120 + random(`rh${i}`) * 260;
      const flick = 0.6 + 0.4 * Math.sin(frame / 4 + i);
      return (
        <g key={i}>
          <rect x={x} y={H - h} width={46 + random(`rw${i}`) * 40} height={h} fill="#1a0600" />
          <ellipse cx={x + 30} cy={H - h} rx={40} ry={70 * flick} fill="#ff7a1a" opacity={0.35} />
        </g>
      );
    })}
    <rect x={0} y={H - 50} width={W} height={50} fill="#120400" />
  </svg>
);

const Battlefield: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <path
      d={`M0 ${H - 260} Q 400 ${H - 380} 800 ${H - 280} T 1600 ${H - 300} T ${W} ${H - 250} V ${H} H 0 Z`}
      fill="#2a0c04"
    />
    {Array.from({ length: 40 }).map((_, i) => {
      const x = random(`sp${i}`) * W;
      const lean = (random(`spl${i}`) - 0.5) * 60;
      const y = H - 120 - random(`spy${i}`) * 120;
      return (
        <line key={i} x1={x} y1={H - 40} x2={x + lean} y2={y} stroke="#140500" strokeWidth={5} />
      );
    })}
    <rect x={0} y={H - 60} width={W} height={60} fill="#0d0300" />
  </svg>
);

const Skyline: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 30 }).map((_, i) => {
      const x = i * 66;
      const h = 160 + random(`b${i}`) * 300;
      const wdt = 50 + random(`bw${i}`) * 30;
      return (
        <g key={i}>
          <rect x={x} y={H - h} width={wdt} height={h} fill="#0b0a1f" />
          {random(`bt${i}`) > 0.6 ? (
            <polygon points={`${x},${H - h} ${x + wdt / 2},${H - h - 70} ${x + wdt},${H - h}`} fill="#0b0a1f" />
          ) : null}
          {Array.from({ length: 6 }).map((__, j) => (
            <rect
              key={j}
              x={x + 10 + (j % 2) * 20}
              y={H - h + 30 + Math.floor(j / 2) * 50}
              width={8}
              height={14}
              fill="#ffd27a"
              opacity={random(`win${i}-${j}-${Math.floor(frame / 40)}`) > 0.45 ? 0.8 : 0.1}
            />
          ))}
        </g>
      );
    })}
  </svg>
);

const Cathedral: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const left = i < 3;
      const x = left ? 40 + i * 150 : W - 190 - (i - 3) * 150;
      return (
        <g key={i} opacity={0.55}>
          <rect x={x} y={120} width={70} height={H - 120} fill="#b89a52" />
          <rect x={x - 15} y={100} width={100} height={30} fill="#a88a42" />
        </g>
      );
    })}
    <path d={`M 560 ${H} V 380 Q 960 40 1360 380 V ${H}`} fill="none" stroke="#fff6d6" strokeWidth={26} opacity={0.35} />
    <rect x={0} y={H - 50} width={W} height={50} fill="#8a6f34" opacity={0.6} />
  </svg>
);

const Massacre: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <path
      d={`M0 ${H - 200} L 200 ${H - 260} L 380 ${H - 210} L 640 ${H - 300} L 900 ${H - 220} L 1180 ${H - 280} L 1460 ${H - 200} L 1700 ${H - 270} L ${W} ${H - 220} V ${H} H 0 Z`}
      fill="#1a0003"
    />
    {Array.from({ length: 30 }).map((_, i) => {
      const x = random(`m${i}`) * W;
      return (
        <line key={i} x1={x} y1={H - 30} x2={x + (random(`ml${i}`) - 0.5) * 80} y2={H - 140 - random(`mh${i}`) * 80} stroke="#0a0001" strokeWidth={6} />
      );
    })}
  </svg>
);

const Castle: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <circle cx={W / 2} cy={260} r={190} fill="#c4122f" opacity={0.85} />
    <circle cx={W / 2} cy={260} r={260} fill="#c4122f" opacity={0.12} />
    {[
      [80, 520],
      [260, 640],
      [430, 460],
      [1430, 470],
      [1600, 650],
      [1760, 540],
    ].map(([x, h], i) => (
      <g key={i}>
        <rect x={x} y={H - h} width={110} height={h} fill="#07000d" />
        <polygon points={`${x - 15},${H - h} ${x + 55},${H - h - 160} ${x + 125},${H - h}`} fill="#07000d" />
      </g>
    ))}
    <rect x={0} y={H - 80} width={W} height={80} fill="#050009" />
  </svg>
);

const Storm: React.FC<{ frame: number }> = ({ frame }) => {
  const cycle = frame % 75;
  const bolt = cycle < 5;
  const seed = Math.floor(frame / 75);
  const bx = 300 + random(`bx${seed}`) * 1320;
  let d = `M ${bx} 0`;
  let x = bx;
  for (let i = 1; i <= 8; i++) {
    x += (random(`bz${seed}-${i}`) - 0.5) * 140;
    d += ` L ${x} ${i * 100}`;
  }
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx={((i * 420 + frame * (1.5 + i * 0.3)) % (W + 600)) - 300}
          cy={80 + i * 45}
          rx={420}
          ry={90}
          fill="#06142e"
          opacity={0.6}
        />
      ))}
      {bolt ? (
        <>
          <rect x={0} y={0} width={W} height={H} fill="#bfe6ff" opacity={0.18 * (5 - cycle) / 5} />
          <path d={d} stroke="#e8f8ff" strokeWidth={7} fill="none" />
          <path d={d} stroke="#5ac8ff" strokeWidth={22} fill="none" opacity={0.35} />
        </>
      ) : null}
      <rect x={0} y={H - 60} width={W} height={60} fill="#020814" />
    </svg>
  );
};

const Pillars: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 8 }).map((_, i) => {
      const x = i < 4 ? 30 + i * 140 : W - 160 - (i - 4) * 140;
      return (
        <g key={i}>
          <rect x={x} y={60} width={90} height={H} fill="#150722" />
          <rect x={x - 12} y={40} width={114} height={40} fill="#1d0b2e" />
          <circle cx={x + 45} cy={140} r={10} fill="#b46bff" opacity={0.7} />
        </g>
      );
    })}
    <ellipse cx={W / 2} cy={H - 40} rx={760} ry={90} fill="#2a1240" opacity={0.8} />
  </svg>
);

const Fireworks: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 6 }).map((_, b) => {
      const period = 52;
      const local = (frame + b * 17) % period;
      const round = Math.floor((frame + b * 17) / period);
      const cx = 150 + random(`fx${b}-${round}`) * 1620;
      const cy = 110 + random(`fy${b}-${round}`) * 320;
      const r = interpolate(local, [0, 32], [0, 150], { extrapolateRight: "clamp" });
      const o = interpolate(local, [0, 8, 40], [0, 1, 0], { extrapolateRight: "clamp" });
      const hue = Math.floor(random(`fh${b}-${round}`) * 360);
      return (
        <g key={b} opacity={o}>
          {Array.from({ length: 18 }).map((__, k) => {
            const a = (k / 18) * Math.PI * 2;
            return (
              <circle key={k} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={5} fill={`hsl(${hue},100%,70%)`} />
            );
          })}
        </g>
      );
    })}
    {Array.from({ length: 24 }).map((_, i) => (
      <g key={`l${i}`}>
        <line x1={i * 84} y1={H - 330} x2={i * 84 + 84} y2={H - 310} stroke="#2b1a0a" strokeWidth={2} />
        <ellipse cx={i * 84 + 42} cy={H - 300} rx={13} ry={18} fill="#ff9a3c" opacity={0.85} />
      </g>
    ))}
    <rect x={0} y={H - 200} width={W} height={200} fill="#070b20" />
  </svg>
);

const Columns: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 6 }).map((_, i) => {
      const x = i < 3 ? 60 + i * 170 : W - 170 - (i - 3) * 170;
      const wave = Math.sin(frame / 12 + i) * 12;
      return (
        <g key={i}>
          <rect x={x} y={80} width={80} height={H} fill="#0c1a3d" />
          <path
            d={`M ${x + 90} 120 h 70 q ${wave} 90 0 180 h -70 Z`}
            fill={i % 2 ? "#1f4fbf" : "#c9a227"}
            opacity={0.7}
          />
        </g>
      );
    })}
    <rect x={0} y={H - 60} width={W} height={60} fill="#081230" />
  </svg>
);

const Clockwork: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {[520, 400, 290].map((r, i) => (
      <g key={i} transform={`rotate(${(i % 2 ? -1 : 1) * frame * (0.4 + i * 0.25)} ${W / 2} ${H / 2})`}>
        <circle cx={W / 2} cy={H / 2} r={r} fill="none" stroke="#5ff3ff" strokeWidth={3} opacity={0.35} />
        {Array.from({ length: 60 }).map((_, k) => {
          const a = (k / 60) * Math.PI * 2;
          const len = k % 5 === 0 ? 34 : 14;
          return (
            <line
              key={k}
              x1={W / 2 + Math.cos(a) * r}
              y1={H / 2 + Math.sin(a) * r}
              x2={W / 2 + Math.cos(a) * (r - len)}
              y2={H / 2 + Math.sin(a) * (r - len)}
              stroke="#9ff8ff"
              strokeWidth={k % 5 === 0 ? 4 : 2}
              opacity={0.45}
            />
          );
        })}
      </g>
    ))}
    <line
      x1={W / 2}
      y1={H / 2}
      x2={W / 2 + Math.cos(frame / 20) * 360}
      y2={H / 2 + Math.sin(frame / 20) * 360}
      stroke="#d8ffff"
      strokeWidth={6}
      opacity={0.5}
    />
  </svg>
);

const Empire: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {[0, 1].map((k) => {
      const a = -20 + Math.sin(frame / 40 + k * 2) * 18 + (k ? 25 : -25);
      const x = k ? 1500 : 420;
      return (
        <polygon
          key={k}
          points={`${x - 18},${H - 120} ${x + 18},${H - 120} ${x + 18 + 900 * Math.sin((a * Math.PI) / 180) + 120},${-200} ${x + 900 * Math.sin((a * Math.PI) / 180) - 120},${-200}`}
          fill="#fff3c4"
          opacity={0.08}
        />
      );
    })}
    {Array.from({ length: 5 }).map((_, i) => {
      const x = ((i * 520 + frame * (0.8 + i * 0.15)) % (W + 700)) - 350;
      const y = 120 + i * 70;
      const s = 0.6 + (i % 3) * 0.25;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={0} rx={210} ry={48} fill="#141a24" />
          <rect x={-60} y={30} width={120} height={34} fill="#0f141c" />
          <polygon points="-210,0 -270,-50 -250,0 -270,50" fill="#141a24" />
          <circle cx={150} cy={0} r={6} fill="#ffb347" opacity={0.6 + 0.4 * Math.sin(frame / 5 + i)} />
        </g>
      );
    })}
    <path d={`M0 ${H - 150} L ${W} ${H - 190} V ${H} H 0 Z`} fill="#11151d" />
    {Array.from({ length: 60 }).map((_, i) => (
      <rect key={i} x={i * 33 + random(`tk${i}`) * 10} y={H - 175 - random(`tkh${i}`) * 26} width={22} height={30} fill="#0b0e14" />
    ))}
  </svg>
);

const DragonWings: React.FC<{ frame: number }> = ({ frame }) => {
  const flap = Math.sin(frame / 16) * 6;
  const wing = (dir: 1 | -1) => (
    <g transform={`translate(${W / 2} 470) scale(${dir} 1) rotate(${-flap})`}>
      <path
        d="M0 0 C 200 -260, 520 -360, 860 -300 C 700 -230, 640 -140, 700 -40 C 560 -110, 470 -40, 520 60 C 380 0, 300 60, 330 160 C 200 90, 90 80, 0 60 Z"
        fill="url(#wingGrad)"
        opacity={0.55}
      />
    </g>
  );
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff4c2" />
          <stop offset="1" stopColor="#3fa9ff" stopOpacity={0.15} />
        </linearGradient>
        <radialGradient id="dragonCore">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffd86b" stopOpacity={0} />
        </radialGradient>
      </defs>
      {wing(1)}
      {wing(-1)}
      <circle cx={W / 2} cy={420} r={260 + Math.sin(frame / 10) * 20} fill="url(#dragonCore)" />
    </svg>
  );
};

const BlackHole: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <defs>
      <radialGradient id="disk" cx="50%" cy="50%" r="50%">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="0.62" stopColor="#ffb36b" />
        <stop offset="0.75" stopColor="#c43cff" stopOpacity={0.8} />
        <stop offset="1" stopColor="#30005a" stopOpacity={0} />
      </radialGradient>
    </defs>
    {Array.from({ length: 70 }).map((_, i) => {
      const a = random(`bh${i}`) * Math.PI * 2 + frame * 0.01 * (1 + random(`bhs${i}`));
      const r = 300 + ((random(`bhr${i}`) * 900 - frame * 4 * (0.5 + random(`bhv${i}`))) % 900 + 900) % 900;
      const x = W / 2 + Math.cos(a) * r;
      const y = 430 + Math.sin(a) * r * 0.55;
      return <line key={i} x1={x} y1={y} x2={x - Math.cos(a) * 26} y2={y - Math.sin(a) * 14} stroke="#e7c6ff" strokeWidth={2} opacity={0.5} />;
    })}
    <g transform={`rotate(${-12} ${W / 2} 430)`}>
      <ellipse cx={W / 2} cy={430} rx={620} ry={150} fill="url(#disk)" transform={`rotate(${frame * 0.3} ${W / 2} 430)`} opacity={0.9} />
    </g>
    <circle cx={W / 2} cy={430} r={180} fill="#000" />
    <circle cx={W / 2} cy={430} r={186} fill="none" stroke="#ffd9a0" strokeWidth={4} opacity={0.8} />
  </svg>
);

const Heaven: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <ellipse cx={W / 2} cy={300} rx={430} ry={90} fill="none" stroke="#fff6cf" strokeWidth={22} opacity={0.6} />
    <ellipse cx={W / 2} cy={300} rx={430} ry={90} fill="none" stroke="#ffd36b" strokeWidth={6} opacity={0.9} />
    {Array.from({ length: 40 }).map((_, i) => {
      const x = random(`fe${i}`) * W + Math.sin(frame / 25 + i) * 50;
      const y = ((random(`fey${i}`) * H + frame * (1 + random(`fes${i}`))) % (H + 60)) - 30;
      const rot = (frame * 2 + i * 40) % 360;
      return <ellipse key={i} cx={x} cy={y} rx={16} ry={5} fill="#ffffff" opacity={0.75} transform={`rotate(${rot} ${x} ${y})`} />;
    })}
    {[0, 1, 2, 3].map((i) => {
      const x = i < 2 ? 80 + i * 200 : W - 180 - (i - 2) * 200;
      return <rect key={i} x={x} y={160} width={100} height={H} fill="#ffffff" opacity={0.35} />;
    })}
    <rect x={0} y={H - 140} width={W} height={140} fill="#ffffff" opacity={0.45} />
  </svg>
);

const SpaceTime: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {Array.from({ length: 12 }).map((_, i) => {
      const p = ((i / 12 + frame / 180) % 1);
      const s = Math.pow(p, 2.2);
      const w = 80 + s * 2400;
      const h = 45 + s * 1350;
      return (
        <rect
          key={i}
          x={W / 2 - w / 2}
          y={470 - h / 2}
          width={w}
          height={h}
          fill="none"
          stroke={i % 2 ? "#ff5ad8" : "#5af0ff"}
          strokeWidth={2 + s * 6}
          opacity={0.15 + 0.6 * (1 - p)}
          transform={`rotate(${p * 40} ${W / 2} 470)`}
        />
      );
    })}
    {Array.from({ length: 16 }).map((_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return (
        <line key={`r${i}`} x1={W / 2} y1={470} x2={W / 2 + Math.cos(a) * 1400} y2={470 + Math.sin(a) * 1400} stroke="#8ff6ff" strokeWidth={1.5} opacity={0.25} />
      );
    })}
  </svg>
);

const Galaxy: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <ellipse cx={W / 2} cy={430} rx={900} ry={360} fill="#ff4fd8" opacity={0.08} />
    <ellipse cx={W / 2 - 300} cy={300} rx={600} ry={220} fill="#5a7bff" opacity={0.08} />
    <g transform={`rotate(${frame * 0.15} ${W / 2} 430)`}>
      {Array.from({ length: 420 }).map((_, i) => {
        const arm = i % 3;
        const t = (i / 420) * 5.5;
        const a = t + (arm * Math.PI * 2) / 3 + (random(`ga${i}`) - 0.5) * 0.5;
        const r = 30 + t * 120 + random(`gr${i}`) * 40;
        const x = W / 2 + Math.cos(a) * r;
        const y = 430 + Math.sin(a) * r * 0.45;
        const c = t < 1.5 ? "#fff3d6" : arm === 0 ? "#ff9af0" : arm === 1 ? "#9ab8ff" : "#ffd6a0";
        return <circle key={i} cx={x} cy={y} r={1 + random(`gz${i}`) * 2.4} fill={c} opacity={0.85} />;
      })}
    </g>
    <circle cx={W / 2} cy={430} r={70} fill="#fff6e0" opacity={0.6} />
  </svg>
);

const Genesis: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <defs>
      <radialGradient id="gen">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.4" stopColor="#ffe9ff" stopOpacity={0.8} />
        <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
      </radialGradient>
    </defs>
    {Array.from({ length: 6 }).map((_, i) => {
      const p = ((i / 6 + frame / 120) % 1);
      return (
        <circle
          key={i}
          cx={W / 2}
          cy={430}
          r={60 + p * 1100}
          fill="none"
          stroke={`hsl(${(i * 60 + frame * 2) % 360}, 100%, 80%)`}
          strokeWidth={6 * (1 - p) + 1}
          opacity={0.7 * (1 - p)}
        />
      );
    })}
    <circle cx={W / 2} cy={430} r={420} fill="url(#gen)" opacity={0.9} />
  </svg>
);

/* ---------- scene table ---------- */

export const SCENES: Record<SceneId, SceneDef> = {
  cave: { sky: ["#010a12", "#05283b", "#0a4656"], rays: "#5fe6ff", particle: "sparkle", particleColor: "#9ff6ff", Silhouette: Crystals },
  forest: { sky: ["#07170f", "#174a2a", "#2d7a40"], rays: "#d8ffb0", particle: "firefly", particleColor: "#e6ff7a", Silhouette: Forest },
  fire: { sky: ["#1c0300", "#6e1600", "#e05a00"], rays: "#ffb347", particle: "ember", particleColor: "#ffa23a", Silhouette: Ruins },
  war: { sky: ["#2a0903", "#7e260a", "#cf6a22"], rays: "#ffcf8a", particle: "ash", particleColor: "#cdb8a8", Silhouette: Battlefield },
  city: { sky: ["#0b0b26", "#3a2a6a", "#c06a7a"], rays: "#ffd3e6", particle: "star", particleColor: "#ffffff", Silhouette: Skyline },
  church: { sky: ["#fff8e6", "#e2cf94", "#9a7a36"], rays: "#ffffff", particle: "sparkle", particleColor: "#fff2b0", Silhouette: Cathedral },
  massacre: { sky: ["#120000", "#4f0007", "#a5000f"], rays: "#ff6a6a", particle: "rain", particleColor: "#ff9a9a", Silhouette: Massacre },
  demon: { sky: ["#030008", "#1d0032", "#470a58"], rays: "#c46bff", particle: "ember", particleColor: "#c77dff", Silhouette: Castle },
  storm: { sky: ["#01050f", "#0a2650", "#1b5aa0"], rays: "#8fd8ff", particle: "rain", particleColor: "#bfe6ff", Silhouette: Storm },
  walpurgis: { sky: ["#05000a", "#1f0d33", "#3d1a55"], rays: "#d6a6ff", particle: "sparkle", particleColor: "#e0b8ff", Silhouette: Pillars },
  festival: { sky: ["#030616", "#0e1c58", "#283a8e"], rays: "#ffe9a8", particle: "star", particleColor: "#ffffff", Silhouette: Fireworks },
  council: { sky: ["#071026", "#1b376f", "#3a64b0"], rays: "#ffe9a8", particle: "sparkle", particleColor: "#ffe08a", Silhouette: Columns },
  chronoa: { sky: ["#000508", "#00232f", "#005468"], rays: "#7af4ff", particle: "sparkle", particleColor: "#aaffff", Silhouette: Clockwork },
  empire: { sky: ["#070a10", "#252e3b", "#6b4a32"], rays: "#ffe0a8", particle: "ash", particleColor: "#bdb3aa", Silhouette: Empire },
  dragon: { sky: ["#020818", "#0b3570", "#e0a640"], rays: "#fff2b0", particle: "sparkle", particleColor: "#ffe9a0", Silhouette: DragonWings },
  void: { sky: ["#000000", "#07000f", "#1a0630"], rays: "#b46bff", particle: "star", particleColor: "#ffffff", Silhouette: BlackHole },
  heaven: { sky: ["#bfe3ff", "#f4f0ff", "#ffe7b0"], rays: "#ffffff", particle: "sparkle", particleColor: "#fff6cf", Silhouette: Heaven },
  spacetime: { sky: ["#05000f", "#1a0a3a", "#00283a"], rays: "#8ff6ff", particle: "sparkle", particleColor: "#ff9af0", Silhouette: SpaceTime },
  cosmos: { sky: ["#02000a", "#140530", "#3a0a4a"], rays: "#ff9af0", particle: "star", particleColor: "#ffffff", Silhouette: Galaxy },
  genesis: { sky: ["#2a1050", "#c27aff", "#fff0ff"], rays: "#ffffff", particle: "sparkle", particleColor: "#ffffff", Silhouette: Genesis },
};

/* ---------- particles ---------- */

const Particles: React.FC<{ kind: ParticleKind; color: string; frame: number }> = ({ kind, color, frame }) => {
  const count = kind === "rain" ? 90 : 55;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {Array.from({ length: count }).map((_, i) => {
        const rx = random(`px${i}`);
        const ry = random(`py${i}`);
        const sp = 0.4 + random(`ps${i}`);
        const size = 2 + random(`pz${i}`) * 4;
        if (kind === "rain") {
          const y = (ry * H + frame * 26 * sp) % (H + 100) - 50;
          const x = (rx * (W + 300) - frame * 6 * sp) % (W + 300);
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke={color} strokeWidth={2} opacity={0.35} />;
        }
        if (kind === "ash") {
          const y = (ry * H + frame * 1.6 * sp) % H;
          const x = rx * W + Math.sin(frame / 30 + i) * 30;
          return <circle key={i} cx={x} cy={y} r={size * 0.8} fill={color} opacity={0.5} />;
        }
        if (kind === "star") {
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(frame / 15 + i * 1.7));
          return <circle key={i} cx={rx * W} cy={ry * H * 0.6} r={size * 0.5} fill={color} opacity={tw} />;
        }
        // rising particles: sparkle / ember / firefly
        const rise = kind === "ember" ? 3.2 : kind === "firefly" ? 0.6 : 1.2;
        const y = H - ((ry * H + frame * rise * sp) % (H + 40));
        const x = rx * W + Math.sin(frame / (kind === "firefly" ? 20 : 35) + i) * (kind === "firefly" ? 40 : 18);
        const o = kind === "firefly" ? 0.4 + 0.6 * Math.abs(Math.sin(frame / 10 + i)) : 0.75;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={size * 2.4} fill={color} opacity={o * 0.18} />
            <circle cx={x} cy={y} r={size * 0.7} fill={color} opacity={o} />
          </g>
        );
      })}
    </svg>
  );
};

const SceneLayer: React.FC<{ scene: SceneId; frame: number; opacity: number }> = ({ scene, frame, opacity }) => {
  const s = SCENES[scene];
  const Sil = s.Silhouette;
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${s.sky[0]} 0%, ${s.sky[1]} 55%, ${s.sky[2]} 100%)` }} />
      <AbsoluteFill
        style={{
          background: `repeating-conic-gradient(from ${frame * 0.25}deg at 50% 38%, ${s.rays}26 0deg 7deg, transparent 7deg 18deg)`,
          maskImage: "radial-gradient(circle at 50% 38%, black 0%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 38%, black 0%, transparent 70%)",
        }}
      />
      <Sil frame={frame} />
      <Particles kind={s.particle} color={s.particleColor} frame={frame} />
    </AbsoluteFill>
  );
};

export const Background: React.FC<{
  scene: SceneId;
  prevScene: SceneId | null;
  mix: number; // 0 → prevScene, 1 → scene
  frame: number;
}> = ({ scene, prevScene, mix, frame }) => {
  const lay = useLayout();
  // Scenes are drawn at 1920×1080; for 9:16 they are scaled to cover and centred.
  const k = lay.bgScale;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          left: (lay.width - W * k) / 2,
          top: (lay.height - H * k) / 2,
          transform: `scale(${k})`,
          transformOrigin: "0 0",
        }}
      >
        {prevScene && prevScene !== scene && mix < 1 ? (
          <SceneLayer scene={prevScene} frame={frame} opacity={1} />
        ) : null}
        <SceneLayer scene={scene} frame={frame} opacity={prevScene && prevScene !== scene ? mix : 1} />
      </div>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
