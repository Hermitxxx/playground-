// Refactored from @react-bits/GlareHover-TS-CSS for deterministic Remotion frame rendering.
// Upstream pointer rAF + CSS transition replaced with deterministic diagonal sheen sweep.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface GlareHoverProps {
  children: React.ReactNode;
  startFrame?: number;
  durationFrames?: number;
  repeatEvery?: number;
  glareOpacity?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
}

export const GlareHover: React.FC<GlareHoverProps> = ({
  children,
  startFrame = 12,
  durationFrames = 34,
  repeatEvery,
  glareOpacity = 0.14,
  borderRadius = 16,
  style,
}) => {
  const frame = useCurrentFrame();
  const effectiveFrame =
    repeatEvery && frame > startFrame
      ? startFrame + ((frame - startFrame) % repeatEvery)
      : frame;

  const progress = interpolate(
    effectiveFrame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const sweepX = interpolate(progress, [0, 1], [-120, 140]);
  const visible = progress > 0 && progress < 1;

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius,
        ...style,
      }}
    >
      {children}
      {visible && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            transform: `translateX(${sweepX.toFixed(1)}%)`,
            backgroundImage: `linear-gradient(115deg, transparent 34%, rgba(242, 242, 240, ${glareOpacity}) 50%, transparent 66%)`,
          }}
        />
      )}
    </div>
  );
};
