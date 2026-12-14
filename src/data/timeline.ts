// Single source of truth for master composition timing, locked directly to public/audio/voiceover.wav (238.64s)
// Total duration: 7200 frames @ 30 fps (4:00.00 including quiet studio fade-out).

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_DURATION_FRAMES = 7200; // 240.00s

export interface PhaseTiming {
  id: string;
  label: string;
  startFrame: number;
  durationInFrames: number;
}

export const PHASES = {
  phase0Hook: {
    id: "Phase0Hook",
    label: "00  THE HOOK",
    startFrame: 0,
    durationInFrames: 492, // 0.00s -> 16.40s
  },
  phase1Reveal: {
    id: "Phase1Reveal",
    label: "01  MEET MYNA",
    startFrame: 492,
    durationInFrames: 542, // 16.40s -> 34.45s
  },
  phase2WhatItDoes: {
    id: "Phase2WhatItDoes",
    label: "02  WHAT IT DOES",
    startFrame: 1034,
    durationInFrames: 1773, // 34.45s -> 93.55s
  },
  phase3WhyUseIt: {
    id: "Phase3WhyUseIt",
    label: "03  WHY USE IT",
    startFrame: 2807,
    durationInFrames: 1683, // 93.55s -> 149.65s
  },
  phase4HowToUse: {
    id: "Phase4HowToUse",
    label: "04  HOW TO USE IT",
    startFrame: 4490,
    durationInFrames: 2080, // 149.65s -> 219.00s
  },
  phase5Ctr: {
    id: "Phase5Ctr",
    label: "05  SUBSCRIBE",
    startFrame: 6570,
    durationInFrames: 261, // 219.00s -> 227.70s
  },
  phase6Outro: {
    id: "Phase6Outro",
    label: "06  OUTRO",
    startFrame: 6831,
    durationInFrames: 369, // 227.70s -> 240.00s
  },
} as const satisfies Record<string, PhaseTiming>;

// Exact global frame hits for restrained tactile micro-SFX
export const SFX_CUES = {
  whoosh: [492, 1034, 2807, 4490, 6570, 6831],
  click: [
    114, // Ctrl+Win hold in Hook
    302, // Slack
    326, // Gmail
    350, // VS Code
    374, // ChatGPT
    1095, // Ctrl+Win in Phase 2A
    1290, // Hands-free tap
    1428, // Esc cancel
    2110, // Ctrl+Alt+Win Command mode
    4600, // Step 1
    4912, // Step 2
    5246, // Step 3
    5545, // Step 4 Ctrl+Win
    6698, // Subscribe button click
  ],
  chime: [
    68, // $0 reveal in Hook
    444, // $0 forever stamp
    1745, // Clean text resolved
    2690, // Dictionary locked
    3850, // Privacy shield verified
    5602, // "Hi!" landed
    6706, // Subscribed confirmation
  ],
} as const;
