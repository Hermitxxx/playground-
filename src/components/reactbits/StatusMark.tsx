// Refactored from @react-bits/StatusMark-TS-CSS for deterministic Remotion frame rendering.
// Upstream Framer motion + @keyframes replaced with pure SVG strokeDashoffset via interpolate().
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface StatusMarkProps {
  startFrame?: number;
  durationFrames?: number;
  size?: number;
  color?: string;
  variant?: "check" | "blocked";
}

export const StatusMark: React.FC<StatusMarkProps> = ({
  startFrame = 0,
  durationFrames = 18,
  size = 26,
  color = "#3BB273",
  variant = "check",
}) => {
  const frame = useCurrentFrame();
  const ringProgress = interpolate(
    frame,
    [startFrame, startFrame + Math.round(durationFrames * 0.6)],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const markProgress = interpolate(
    frame,
    [startFrame + Math.round(durationFrames * 0.4), startFrame + durationFrames],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const circumference = 2 * Math.PI * 10;
  const checkLength = 18;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="rgba(200, 200, 200, 0.16)"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - ringProgress)}
        strokeLinecap="round"
        transform="rotate(-90 12 12)"
      />
      {variant === "check" ? (
        <path
          d="M7.6 12.2L10.6 15.2L16.6 9.1"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={checkLength}
          strokeDashoffset={checkLength * (1 - markProgress)}
        />
      ) : (
        <path
          d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeDasharray={22}
          strokeDashoffset={22 * (1 - markProgress)}
        />
      )}
    </svg>
  );
};
