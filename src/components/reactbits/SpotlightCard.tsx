// Refactored from @react-bits/SpotlightCard-TS-CSS for deterministic Remotion frame rendering.
// Upstream pointer rAF + WebGL/backdrop replaced with pure CSS radial-gradient studio key light.
import React from "react";
import { useCurrentFrame } from "remotion";

export interface SpotlightCardProps {
  children: React.ReactNode;
  accentColor?: string;
  borderColor?: string;
  padding?: number | string;
  borderRadius?: number;
  style?: React.CSSProperties;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  accentColor = "rgba(200, 200, 200, 0.08)",
  borderColor = "rgba(200, 200, 200, 0.14)",
  padding = 28,
  borderRadius = 16,
  style,
}) => {
  const frame = useCurrentFrame();
  // Gentle, deterministic studio key-light drift modeled on brand-identity.jpeg
  const lightX = 78 + Math.sin(frame / 48) * 6;
  const lightY = 14 + Math.cos(frame / 58) * 4;

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#141416",
        backgroundImage: `radial-gradient(520px circle at ${lightX.toFixed(1)}% ${lightY.toFixed(1)}%, ${accentColor}, transparent 68%)`,
        border: `1px solid ${borderColor}`,
        borderRadius,
        padding,
        boxShadow:
          "inset 0 1px 0 rgba(242, 242, 240, 0.11), 0 24px 56px rgba(1, 1, 1, 0.58)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
