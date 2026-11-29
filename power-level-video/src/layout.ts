// Screen geometry for each output format. Every positioned element reads
// from here, so the same animation works in 16:9 and 9:16.

export type Layout = {
  width: number;
  height: number;
  portrait: boolean;
  // characters (centre x, bottom y)
  leftX: number;
  rightX: number;
  charBaseH: number;
  charBottom: number;
  charBottomSmall: number; // for small sprites (slimes)
  charMaxW: number;
  enterFromX: number; // new character slides in from here
  exitDX: number; // outgoing character slides this far left
  // bars
  barW: number;
  leftBarX: number;
  rightBarX: number;
  baseline: number;
  maxBarH: number;
  numberMaxFont: number;
  // badges / HUD
  badgeScale: number;
  plateTop: number;
  plateWidth: number;
  plateFont: number; // name font at full size
  arcTop: number;
  calloutFont: number;
  // scale factor for the 1920×1080 procedural backgrounds
  bgScale: number;
};

export const LANDSCAPE: Layout = {
  width: 1920,
  height: 1080,
  portrait: false,
  leftX: 330,
  rightX: 1590,
  charBaseH: 900,
  charBottom: 1100,
  charBottomSmall: 905,
  charMaxW: 600,
  enterFromX: 2450,
  exitDX: 700,
  barW: 330,
  leftBarX: 960 - 15 - 330,
  rightBarX: 960 + 15,
  baseline: 862,
  maxBarH: 660,
  numberMaxFont: 88,
  badgeScale: 1,
  plateTop: 34,
  plateWidth: 560,
  plateFont: 64,
  arcTop: 40,
  calloutFont: 54,
  bgScale: 1,
};

// 1080×1920: characters stand above their bars; the bottom ~280px is kept
// free for TikTok / Shorts captions and buttons.
export const PORTRAIT: Layout = {
  width: 1080,
  height: 1920,
  portrait: true,
  leftX: 290,
  rightX: 790,
  charBaseH: 600,
  charBottom: 1010,
  charBottomSmall: 1000,
  charMaxW: 500,
  enterFromX: 1600,
  exitDX: 620,
  barW: 250,
  leftBarX: 290 - 125,
  rightBarX: 790 - 125,
  baseline: 1500,
  maxBarH: 470,
  numberMaxFont: 70,
  badgeScale: 0.78,
  plateTop: 215,
  plateWidth: 480,
  plateFont: 50,
  arcTop: 138,
  calloutFont: 46,
  bgScale: 1920 / 1080,
};

export const LAYOUTS = { landscape: LANDSCAPE, portrait: PORTRAIT };
export type LayoutId = keyof typeof LAYOUTS;
