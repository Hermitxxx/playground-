// Refactored from @react-bits/RotatingText-TS-CSS for deterministic Remotion frame rendering.
// Upstream Framer motion + setTimeout replaced with pure frame stepping + 2D clip slide (Android tile-safe).
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface RotatingTextProps {
  words: string[];
  startFrame?: number;
  stepFrames?: number;
  loop?: boolean;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
}

export const RotatingText: React.FC<RotatingTextProps> = ({
  words,
  startFrame = 0,
  stepFrames = 24,
  loop = false,
  style,
  containerStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const elapsed = Math.max(0, frame - startFrame);
  const rawIdx = Math.floor(elapsed / stepFrames);
  const idx = loop
    ? rawIdx % words.length
    : Math.min(words.length - 1, rawIdx);
  const stepLocal = elapsed - rawIdx * stepFrames;

  const enter = spring({
    frame: stepLocal,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.75 },
  });

  const translateY = interpolate(enter, [0, 1], [36, 0]);
  const opacity = interpolate(enter, [0, 0.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-flex",
        overflow: "hidden",
        verticalAlign: "bottom",
        ...containerStyle,
      }}
    >
      <span
        style={{
          display: "inline-block",
          transform: `translateY(${translateY.toFixed(2)}px)`,
          opacity,
          ...style,
        }}
      >
        {words[idx]}
      </span>
    </span>
  );
};
