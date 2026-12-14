// Frame-driven SVG architectural connector line with solid terminal nodes.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../theme/tokens";

export interface SvgConnectorProps {
  width: number;
  height: number;
  d: string;
  pathLength?: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  strokeWidth?: number;
  endPoint?: { x: number; y: number };
}

export const SvgConnector: React.FC<SvgConnectorProps> = ({
  width,
  height,
  d,
  pathLength = 260,
  startFrame = 0,
  durationFrames = 20,
  color = COLORS.mynaGold,
  strokeWidth = 2,
  endPoint,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <path
        d={d}
        stroke="rgba(200, 200, 200, 0.15)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - progress)}
      />
      {endPoint && progress > 0.85 && (
        <circle cx={endPoint.x} cy={endPoint.y} r={4.5} fill={color} />
      )}
    </svg>
  );
};
