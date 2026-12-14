// Refactored from @react-bits/ShinyText-TS-CSS for deterministic Remotion frame rendering.
// Upstream rAF + setTimeout replaced with deterministic backgroundPosition interpolation.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export interface ShinyTextProps {
  text: string;
  startFrame?: number;
  cycleFrames?: number;
  baseColor?: string;
  shineColor?: string;
  style?: React.CSSProperties;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  startFrame = 0,
  cycleFrames = 75,
  baseColor = "#C8C8C8",
  shineColor = "#F2F2F0",
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame) % Math.max(1, cycleFrames);
  const pos = interpolate(local, [0, cycleFrames], [120, -20]);

  return (
    <span
      style={{
        display: "inline-block",
        backgroundImage: `linear-gradient(110deg, ${baseColor} 32%, ${shineColor} 50%, ${baseColor} 68%)`,
        backgroundSize: "240% 100%",
        backgroundPosition: `${pos.toFixed(1)}% 0%`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        ...style,
      }}
    >
      {text}
    </span>
  );
};
