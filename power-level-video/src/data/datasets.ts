import { createContext, useContext } from "react";
import { MUSIC_FILE, MUSIC_OFFSET_SECONDS, OUTRO_HEADLINE, SONG_CREDIT, SUBTITLE, TAGLINE, TITLE } from "./config";
import rimuruSchedule from "./schedule.json";
import subordinatesSchedule from "./schedule-subordinates.json";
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
};

const make = (d: Omit<Dataset, "schedule">, override: Partial<Schedule>): Dataset => ({
  ...d,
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
    },
    rimuruSchedule as Partial<Schedule>,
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
    },
    subordinatesSchedule as Partial<Schedule>,
  ),
} satisfies Record<string, Dataset>;

export type DatasetId = keyof typeof DATASETS;

export const DatasetContext = createContext<Dataset>(DATASETS.rimuru);
export const useDataset = () => useContext(DatasetContext);
