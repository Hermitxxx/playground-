// Remotion Root: registers full MynaTutorial + standalone preview compositions for every phase.
import React from "react";
import { Composition, Folder } from "remotion";
import { MynaTutorial } from "./Composition";
import {
  PHASES,
  TOTAL_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./data/timeline";
import { Phase0Hook } from "./scenes/Phase0Hook";
import { Phase1Reveal } from "./scenes/Phase1Reveal";
import { Phase2WhatItDoes } from "./scenes/Phase2WhatItDoes";
import { Phase3WhyUseIt } from "./scenes/Phase3WhyUseIt";
import { Phase4HowToUse } from "./scenes/Phase4HowToUse";
import { Phase5Ctr } from "./scenes/Phase5Ctr";
import { Phase6Outro } from "./scenes/Phase6Outro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MynaTutorial"
        component={MynaTutorial}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showCaptions: true,
          enableBgm: true,
        }}
      />

      <Folder name="Scenes">
        <Composition
          id="Phase0Hook"
          component={Phase0Hook}
          durationInFrames={PHASES.phase0Hook.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase1Reveal"
          component={Phase1Reveal}
          durationInFrames={PHASES.phase1Reveal.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase2WhatItDoes"
          component={Phase2WhatItDoes}
          durationInFrames={PHASES.phase2WhatItDoes.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase3WhyUseIt"
          component={Phase3WhyUseIt}
          durationInFrames={PHASES.phase3WhyUseIt.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase4HowToUse"
          component={Phase4HowToUse}
          durationInFrames={PHASES.phase4HowToUse.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase5Ctr"
          component={Phase5Ctr}
          durationInFrames={PHASES.phase5Ctr.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Phase6Outro"
          component={Phase6Outro}
          durationInFrames={PHASES.phase6Outro.durationInFrames}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
      </Folder>
    </>
  );
};
