// Refactored from @react-bits/BlurText-TS-CSS for deterministic Remotion frame rendering.
// Upstream Framer motion + setTimeout + IntersectionObserver replaced with pure useCurrentFrame().
// Blur is clamped to `none` once settled to stay Android compositor-safe.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface BlurTextProps {
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  durationFrames?: number;
  maxBlurPx?: number;
  style?: React.CSSProperties;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  startFrame = 0,
  staggerFrames = 2,
  durationFrames = 14,
  maxBlurPx = 5,
  style,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");

  return (
    <span
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        columnGap: "0.28em",
        rowGap: "0.08em",
        ...style,
      }}
    >
      {words.map((word, idx) => {
        const s = startFrame + idx * staggerFrames;
        const e = s + durationFrames;
        const progress = interpolate(frame, [s, e], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(progress, [0, 1], [14, 0]);
        const blur = (1 - progress) * maxBlurPx;

        return (
          <span
            key={`${idx}-${word}`}
            style={{
              display: "inline-block",
              opacity: progress,
              transform: `translateY(${y.toFixed(2)}px)`,
              filter: blur > 0.25 ? `blur(${blur.toFixed(2)}px)` : "none",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};
