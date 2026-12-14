// Master Remotion Composition: github.com/swole/myna (4:00.00 @ 1080p30)
// Assembles Phases 0-6 with <Sequence premountFor={15}> for low-RAM Android stability,
// primary voiceover.wav, restrained ducked BGM, beat-synced local tactile SFX, and SRT captions.
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { COLORS } from "./theme/tokens";
import { PHASES, SFX_CUES, TOTAL_DURATION_FRAMES } from "./data/timeline";
import { CaptionTrack } from "./components/ui/CaptionTrack";
import { Phase0Hook } from "./scenes/Phase0Hook";
import { Phase1Reveal } from "./scenes/Phase1Reveal";
import { Phase2WhatItDoes } from "./scenes/Phase2WhatItDoes";
import { Phase3WhyUseIt } from "./scenes/Phase3WhyUseIt";
import { Phase4HowToUse } from "./scenes/Phase4HowToUse";
import { Phase5Ctr } from "./scenes/Phase5Ctr";
import { Phase6Outro } from "./scenes/Phase6Outro";

export interface MynaTutorialProps {
  showCaptions?: boolean;
  enableBgm?: boolean;
}

const PREMOUNT_FRAMES = 15; // 0.5s — keeps peak Android RAM low

export const MynaTutorial: React.FC<MynaTutorialProps> = ({
  showCaptions = true,
  enableBgm = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvas }}>
      {/* Primary Voiceover (238.64s exact WAV) */}
      <Audio src={staticFile("audio/voiceover.wav")} volume={1.0} />

      {/* Restrained Luxury Editorial BGM (-23dB, smooth fade-out over final 50 frames) */}
      {enableBgm && (
        <Audio
          src={staticFile("audio/bgm.mp3")}
          loop
          volume={(f) =>
            interpolate(
              f,
              [0, 30, TOTAL_DURATION_FRAMES - 50, TOTAL_DURATION_FRAMES],
              [0, 0.065, 0.065, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
        />
      )}

      {/* Beat-Synced Local Tactile Micro-SFX */}
      {SFX_CUES.whoosh.map((from) => (
        <Sequence key={`whoosh-${from}`} from={from} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
        </Sequence>
      ))}
      {SFX_CUES.click.map((from) => (
        <Sequence key={`click-${from}`} from={from} durationInFrames={8}>
          <Audio src={staticFile("audio/sfx/click.wav")} volume={0.22} />
        </Sequence>
      ))}
      {SFX_CUES.chime.map((from) => (
        <Sequence key={`chime-${from}`} from={from} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx/chime.wav")} volume={0.2} />
        </Sequence>
      ))}

      {/* Seven Sequenced Tutorial Phases */}
      <Sequence
        name="Phase 0 — Triple Hook"
        from={PHASES.phase0Hook.startFrame}
        durationInFrames={PHASES.phase0Hook.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase0Hook />
      </Sequence>

      <Sequence
        name="Phase 1 — Brand Stinger & Reveal"
        from={PHASES.phase1Reveal.startFrame}
        durationInFrames={PHASES.phase1Reveal.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase1Reveal />
      </Sequence>

      <Sequence
        name="Phase 2 — What It Does"
        from={PHASES.phase2WhatItDoes.startFrame}
        durationInFrames={PHASES.phase2WhatItDoes.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase2WhatItDoes />
      </Sequence>

      <Sequence
        name="Phase 3 — Why Use It"
        from={PHASES.phase3WhyUseIt.startFrame}
        durationInFrames={PHASES.phase3WhyUseIt.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase3WhyUseIt />
      </Sequence>

      <Sequence
        name="Phase 4 — How To Use It"
        from={PHASES.phase4HowToUse.startFrame}
        durationInFrames={PHASES.phase4HowToUse.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase4HowToUse />
      </Sequence>

      <Sequence
        name="Phase 5 — Quick CTR"
        from={PHASES.phase5Ctr.startFrame}
        durationInFrames={PHASES.phase5Ctr.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase5Ctr />
      </Sequence>

      <Sequence
        name="Phase 6 — Outro"
        from={PHASES.phase6Outro.startFrame}
        durationInFrames={PHASES.phase6Outro.durationInFrames}
        premountFor={PREMOUNT_FRAMES}
      >
        <Phase6Outro />
      </Sequence>

      {/* Synchronized SRT Captions */}
      {showCaptions && <CaptionTrack srtPath="captions/script.srt" />}
    </AbsoluteFill>
  );
};
