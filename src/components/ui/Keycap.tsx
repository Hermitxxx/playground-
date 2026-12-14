// Tactile matte obsidian keycap with deterministic physical press depression.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../theme/tokens";
import { FONTS } from "../../theme/fonts";

export interface KeycapProps {
  label: string;
  pressed?: boolean;
  pressFrame?: number;
  releaseFrame?: number;
  accentColor?: string;
  size?: "md" | "lg";
}

export const Keycap: React.FC<KeycapProps> = ({
  label,
  pressed,
  pressFrame,
  releaseFrame,
  accentColor = COLORS.mynaGold,
  size = "lg",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let activeAmount = 0;
  if (pressed !== undefined) {
    activeAmount = pressed ? 1 : 0;
  } else if (pressFrame !== undefined) {
    const down = spring({
      frame: frame - pressFrame,
      fps,
      config: { damping: 18, stiffness: 220, mass: 0.6 },
    });
    const up =
      releaseFrame !== undefined
        ? spring({
            frame: frame - releaseFrame,
            fps,
            config: { damping: 20, stiffness: 180, mass: 0.7 },
          })
        : 0;
    activeAmount = Math.max(0, Math.min(1, down - up));
  }

  const translateY = interpolate(activeAmount, [0, 1], [0, 4]);
  const bottomLip = interpolate(activeAmount, [0, 1], [5, 1]);
  const isPressed = activeAmount > 0.35;

  const height = size === "lg" ? 64 : 48;
  const minWidth = size === "lg" ? 96 : 74;
  const fontSize = size === "lg" ? 24 : 18;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height,
        minWidth,
        padding: size === "lg" ? "0 24px" : "0 16px",
        borderRadius: 12,
        backgroundColor: isPressed ? "#242429" : "#1B1B1F",
        border: `1.5px solid ${isPressed ? accentColor : COLORS.hairlineStrong}`,
        boxShadow: `0 ${bottomLip.toFixed(1)}px 0 #0B0B0D, inset 0 1px 0 rgba(242, 242, 240, 0.14)`,
        transform: `translateY(${translateY.toFixed(2)}px)`,
        fontFamily: FONTS.mono,
        fontSize,
        fontWeight: 600,
        color: isPressed ? accentColor : COLORS.foilWhite,
        letterSpacing: "0.02em",
      }}
    >
      {label}
    </div>
  );
};
