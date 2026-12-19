import React from "react";
import { Composition } from "remotion";
import { DURATION, FPS, H, W } from "./kit";
import { SCENES } from "./scenes";

export const Root: React.FC = () => (
  <>
    {SCENES.map((s) => (
      <Composition key={s.id} id={s.id} component={s.component} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    ))}
  </>
);
