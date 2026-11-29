import React from "react";
import { Composition } from "remotion";
import { PowerLevel } from "./PowerLevel";
import { DATASETS } from "./data/datasets";
import { FPS } from "./data/timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RimuruPowerLevels"
        component={PowerLevel}
        durationInFrames={DATASETS.rimuru.schedule.total}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ dataset: "rimuru" as const }}
      />
      <Composition
        id="TempestSubordinates"
        component={PowerLevel}
        durationInFrames={DATASETS.subordinates.schedule.total}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ dataset: "subordinates" as const }}
      />
    </>
  );
};
