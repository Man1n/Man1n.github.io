import React from "react";
import { Composition } from "remotion";
import { PowerLevel } from "./PowerLevel";
import { FPS, SCHEDULE } from "./data/timing";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RimuruPowerLevels"
      component={PowerLevel}
      durationInFrames={SCHEDULE.total}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
