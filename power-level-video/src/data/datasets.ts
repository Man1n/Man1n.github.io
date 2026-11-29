import { createContext, useContext } from "react";
import { MUSIC_FILE, MUSIC_OFFSET_SECONDS, OUTRO_HEADLINE, SONG_CREDIT, SUBTITLE, TAGLINE, TITLE } from "./config";
import rimuruSchedule from "./schedule.json";
import subordinatesSchedule from "./schedule-subordinates.json";
import top10Schedule from "./schedule-top10.json";
import { LAYOUTS, type Layout, type LayoutId } from "../layout";
import { STAGES, type Stage } from "./stages";
import { SUBORDINATES } from "./subordinates";
import { resolveSchedule, type Schedule } from "./timing";

// One dataset = one video. The animation code is shared.
export type Dataset = {
  stages: Stage[];
  schedule: Schedule;
  music: string | null;
  musicOffset: number; // seconds
  title: string;
  subtitle: string;
  tagline: string;
  outroHeadline: string; // "A → B" renders a bold arrow
  songCredit: string;
  labelStyle: "stage" | "rank"; // "STAGE 07" or "RANK #12"
  intro: { left: string; leftHeight: number; right: string; rightHeight: number };
  layout: LayoutId;
  pace: Pace;
  header?: string; // fixed title line (portrait shorts)
};

// Frames inside one step: slide-in, then the bar climbs and counts up.
export type Pace = { trans: number; riseStart: number; riseLen: number };
export const NORMAL_PACE: Pace = { trans: 18, riseStart: 18, riseLen: 54 };
export const FAST_PACE: Pace = { trans: 12, riseStart: 12, riseLen: 36 };
export const impactOf = (p: Pace) => p.riseStart + p.riseLen;

type ScheduleFile = Partial<Schedule> & { musicOffset?: number };

const make = (d: Omit<Dataset, "schedule">, override: ScheduleFile): Dataset => ({
  ...d,
  // a beat-synced schedule cut from the middle of a song carries its offset
  musicOffset: override.musicOffset ?? d.musicOffset,
  schedule: resolveSchedule(d.stages.length - 1, override),
});

export const DATASETS = {
  rimuru: make(
    {
      stages: STAGES,
      music: MUSIC_FILE,
      musicOffset: MUSIC_OFFSET_SECONDS,
      title: TITLE,
      subtitle: SUBTITLE,
      tagline: TAGLINE,
      outroHeadline: OUTRO_HEADLINE,
      songCredit: SONG_CREDIT,
      labelStyle: "stage",
      intro: { left: "slime-newborn.png", leftHeight: 300, right: "demon-lord-manga.png", rightHeight: 1000 },
      layout: "landscape",
      pace: NORMAL_PACE,
    },
    rimuruSchedule as ScheduleFile,
  ),
  subordinates: make(
    {
      stages: SUBORDINATES,
      music: MUSIC_FILE,
      musicOffset: MUSIC_OFFSET_SECONDS,
      title: "RIMURU'S SUBORDINATES",
      subtitle: "POWER RANKING",
      tagline: "Official EP from the Light Novel · Weakest to Strongest",
      outroHeadline: "GOBTA → ZEGION",
      songCredit: SONG_CREDIT,
      labelStyle: "rank",
      intro: { left: "sub-gobta.png", leftHeight: 620, right: "sub-diablo.png", rightHeight: 1000 },
      layout: "landscape",
      pace: NORMAL_PACE,
    },
    subordinatesSchedule as ScheduleFile,
  ),
  // 9:16 short: the top 10 of the ranking over the song's final chorus
  top10: make(
    {
      stages: SUBORDINATES.slice(-10),
      music: MUSIC_FILE,
      musicOffset: 0,
      title: "TOP 10 STRONGEST",
      subtitle: "RIMURU'S SUBORDINATES",
      tagline: "Ranked by official Light Novel EP",
      outroHeadline: "BERETTA → ZEGION",
      songCredit: SONG_CREDIT,
      labelStyle: "rank",
      intro: { left: "sub-shion.png", leftHeight: 720, right: "sub-diablo.png", rightHeight: 1150 },
      layout: "portrait",
      pace: FAST_PACE,
      header: "TOP 10 · RIMURU'S SUBORDINATES",
    },
    top10Schedule as ScheduleFile,
  ),
} satisfies Record<string, Dataset>;

export type DatasetId = keyof typeof DATASETS;

export const DatasetContext = createContext<Dataset>(DATASETS.rimuru);
export const useDataset = () => useContext(DatasetContext);
export const useLayout = (): Layout => LAYOUTS[useContext(DatasetContext).layout];
