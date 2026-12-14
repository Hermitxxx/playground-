// Refactored from @react-bits/SplitText-TS-CSS for deterministic Remotion frame rendering.
// Upstream GSAP + ScrollTrigger + rAF replaced with pure useCurrentFrame() + spring().
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface SplitTextProps {
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  splitBy?: "words" | "chars";
  fromY?: number;
  style?: React.CSSProperties;
  highlightWords?: Record<string, string>;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  startFrame = 0,
  staggerFrames = 3,
  splitBy = "words",
  fromY = 26,
  style,
  highlightWords,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tokens = splitBy === "words" ? text.split(" ") : Array.from(text);

  return (
    <span
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        columnGap: splitBy === "words" ? "0.28em" : 0,
        rowGap: "0.08em",
        ...style,
      }}
    >
      {tokens.map((token, idx) => {
        const localFrame = frame - startFrame - idx * staggerFrames;
        const progress = spring({
          frame: localFrame,
          fps,
          config: { damping: 24, stiffness: 125, mass: 0.9 },
        });
        const opacity = interpolate(progress, [0, 0.7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(progress, [0, 1], [fromY, 0]);
        const cleanWord = token.replace(/[.,!?;:]/g, "");
        const colorOverride = highlightWords?.[token] ?? highlightWords?.[cleanWord];

        return (
          <span
            key={`${idx}-${token}`}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${y.toFixed(2)}px)`,
              color: colorOverride,
              whiteSpace: splitBy === "chars" && token === " " ? "pre" : "normal",
            }}
          >
            {token}
          </span>
        );
      })}
    </span>
  );
};
