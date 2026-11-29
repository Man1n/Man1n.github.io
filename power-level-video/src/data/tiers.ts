// Tier badges use Tensura's own in-world rank / threat classes
// (Rank F → A, Special A "Calamity", Demon Lord classes), the way the
// reference video uses Naruto ranks ("Low Kage Level", "Legend Level").

export type TierId =
  | "human"
  | "rankF"
  | "rankE"
  | "rankD"
  | "rankC"
  | "rankB"
  | "rankAminus"
  | "rankA"
  | "calamity"
  | "seed"
  | "disaster"
  | "octagram"
  | "peak"
  | "specialS"
  | "greaterMajin"
  | "trueDemonLord"
  | "divinity"
  | "trueDragon"
  | "catastrophe"
  | "creator"
  | "lowSpirit"
  | "weakened";

export type Tier = {
  label: string; // first word, white
  accent: string; // second word, coloured
  // bar gradient (top → bottom) and badge background
  barTop: string;
  barBottom: string;
  badgeFrom: string;
  badgeTo: string;
  glow: string;
};

export const TIERS: Record<TierId, Tier> = {
  human: {
    label: "HUMAN",
    accent: "LEVEL",
    barTop: "#d7dde4",
    barBottom: "#8a96a3",
    badgeFrom: "#3b4450",
    badgeTo: "#1d232b",
    glow: "#c9d3dd",
  },
  rankF: {
    label: "RANK",
    accent: "F",
    barTop: "#b7c2a3",
    barBottom: "#6f7d5c",
    badgeFrom: "#3d4733",
    badgeTo: "#1f2619",
    glow: "#c4d6a6",
  },
  rankE: {
    label: "RANK",
    accent: "E",
    barTop: "#9fe0b0",
    barBottom: "#3e9b5d",
    badgeFrom: "#24563a",
    badgeTo: "#12301f",
    glow: "#8ff0ad",
  },
  rankD: {
    label: "RANK",
    accent: "D",
    barTop: "#7ef0d2",
    barBottom: "#159e86",
    badgeFrom: "#145e52",
    badgeTo: "#0a332d",
    glow: "#6cf5d6",
  },
  rankC: {
    label: "RANK",
    accent: "C",
    barTop: "#7fd8ff",
    barBottom: "#1683c9",
    badgeFrom: "#14507e",
    badgeTo: "#0a2a45",
    glow: "#77d4ff",
  },
  rankB: {
    label: "RANK",
    accent: "B",
    barTop: "#8fa8ff",
    barBottom: "#2f48d6",
    badgeFrom: "#24318f",
    badgeTo: "#111952",
    glow: "#8ea6ff",
  },
  rankAminus: {
    label: "RANK",
    accent: "A-",
    barTop: "#c9a0ff",
    barBottom: "#7135e0",
    badgeFrom: "#4b2394",
    badgeTo: "#261150",
    glow: "#c39bff",
  },
  rankA: {
    label: "HAZARD",
    accent: "LEVEL",
    barTop: "#ffe066",
    barBottom: "#ff8a00",
    badgeFrom: "#a34f00",
    badgeTo: "#542800",
    glow: "#ffc23d",
  },
  calamity: {
    label: "CALAMITY",
    accent: "LEVEL",
    barTop: "#ff9a7a",
    barBottom: "#e0221b",
    badgeFrom: "#8f1210",
    badgeTo: "#4a0807",
    glow: "#ff5a3d",
  },
  seed: {
    label: "DEMON LORD",
    accent: "SEED",
    barTop: "#ff6b8b",
    barBottom: "#8a0030",
    badgeFrom: "#5c0020",
    badgeTo: "#26000d",
    glow: "#ff3d6e",
  },
  disaster: {
    label: "DISASTER",
    accent: "LEVEL",
    barTop: "#e19bff",
    barBottom: "#7a00d9",
    badgeFrom: "#4a0a85",
    badgeTo: "#1f0338",
    glow: "#d77bff",
  },
  octagram: {
    label: "OCTAGRAM",
    accent: "LEVEL",
    barTop: "#fff3a6",
    barBottom: "#e6a800",
    badgeFrom: "#7a5800",
    badgeTo: "#3a2900",
    glow: "#ffd84a",
  },
  peak: {
    label: "DISASTER",
    accent: "MAX",
    barTop: "#b9fbff",
    barBottom: "#00a6d6",
    badgeFrom: "#00566f",
    badgeTo: "#002330",
    glow: "#7af4ff",
  },
  greaterMajin: {
    label: "GREATER",
    accent: "MAJIN",
    barTop: "#a8f0b8",
    barBottom: "#2f9e57",
    badgeFrom: "#1d5634",
    badgeTo: "#0d2b19",
    glow: "#8ff0ad",
  },
  trueDemonLord: {
    label: "TRUE DEMON LORD",
    accent: "CLASS",
    barTop: "#e19bff",
    barBottom: "#7a00d9",
    badgeFrom: "#4a0a85",
    badgeTo: "#1f0338",
    glow: "#d77bff",
  },
  divinity: {
    label: "DIVINITY",
    accent: "LEVEL",
    barTop: "#fff3a6",
    barBottom: "#e6a800",
    badgeFrom: "#7a5800",
    badgeTo: "#3a2900",
    glow: "#ffd84a",
  },
  specialS: {
    label: "SPECIAL",
    accent: "S RANK",
    barTop: "#ffd0f0",
    barBottom: "#d6159b",
    badgeFrom: "#7a0a58",
    badgeTo: "#38042a",
    glow: "#ff6ad5",
  },
  trueDragon: {
    label: "TRUE DRAGON",
    accent: "LEVEL",
    barTop: "#fff6c9",
    barBottom: "#3fa9ff",
    badgeFrom: "#0d3f7a",
    badgeTo: "#061c38",
    glow: "#9fe3ff",
  },
  catastrophe: {
    label: "CATASTROPHE",
    accent: "LEVEL",
    barTop: "#ffe1a8",
    barBottom: "#ff3c00",
    badgeFrom: "#7a1500",
    badgeTo: "#2e0700",
    glow: "#ff9b3d",
  },
  creator: {
    label: "CHAOS",
    accent: "CREATOR",
    barTop: "#ffffff",
    barBottom: "#ffb3ff",
    badgeFrom: "#2a0a4a",
    badgeTo: "#000000",
    glow: "#ffffff",
  },
  lowSpirit: {
    label: "LOW",
    accent: "SPIRIT",
    barTop: "#9aa0a6",
    barBottom: "#4a4f55",
    badgeFrom: "#2c3035",
    badgeTo: "#15181b",
    glow: "#8d949b",
  },
  weakened: {
    label: "HOLY FIELD",
    accent: "WEAKENED",
    barTop: "#ffd1d1",
    barBottom: "#a83232",
    badgeFrom: "#5e1717",
    badgeTo: "#2b0909",
    glow: "#ff8f8f",
  },
};
