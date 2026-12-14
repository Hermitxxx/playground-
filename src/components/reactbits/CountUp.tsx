// Refactored from @react-bits/CountUp-TS-CSS for deterministic Remotion frame rendering.
// Upstream Framer motion spring replaced with pure Easing.bezier interpolate + tabular-nums.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface CountUpProps {
  from: number;
  to: number;
  startFrame?: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  separator?: boolean;
  style?: React.CSSProperties;
}

export const CountUp: React.FC<CountUpProps> = ({
  from,
  to,
  startFrame = 0,
  durationFrames = 26,
  prefix = "",
  suffix = "",
  decimals = 0,
  separator = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const value = interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [from, to],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const formatted = separator
    ? new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(decimals === 0 ? Math.round(value) : value)
    : value.toFixed(decimals);

  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
