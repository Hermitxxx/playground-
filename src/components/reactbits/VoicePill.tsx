// Refactored from @react-bits/VoicePill-TS-CSS for deterministic Remotion frame rendering.
// Matches Myna's real pill states from pills.png without canvas rAF or CSS transitions.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type VoicePillState =
  | "idle"
  | "listening"
  | "handsfree"
  | "command"
  | "writing"
  | "done"
  | "alert";

export interface VoicePillProps {
  state: VoicePillState;
  startFrame?: number;
  timerText?: string;
  label?: string;
  scale?: number;
}

const BAR_COUNT = 8;

export const VoicePill: React.FC<VoicePillProps> = ({
  state,
  startFrame = 0,
  timerText = "0:14",
  label,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 20, stiffness: 170, mass: 0.75 },
  });

  const barColor =
    state === "command"
      ? "#5CA4D6"
      : state === "done"
        ? "#3BB273"
        : state === "alert"
          ? "#D65A5A"
          : "#D9A834";

  const borderColor =
    state === "command"
      ? "rgba(92, 164, 214, 0.55)"
      : state === "done"
        ? "rgba(59, 178, 115, 0.55)"
        : state === "alert"
          ? "rgba(214, 90, 90, 0.6)"
          : state === "listening" || state === "handsfree"
            ? "rgba(217, 168, 52, 0.55)"
            : "rgba(200, 200, 200, 0.22)";

  const capsuleWidth =
    state === "idle"
      ? 144
      : state === "handsfree"
        ? 238
        : state === "alert"
          ? 246
          : label
            ? 236
            : 184;

  const s = interpolate(pop, [0, 1], [0.88, 1]) * scale;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        height: 54,
        minWidth: capsuleWidth,
        padding: "0 20px",
        borderRadius: 999,
        backgroundColor: "#141416",
        border: `1.5px solid ${borderColor}`,
        boxShadow:
          "inset 0 1px 0 rgba(242, 242, 240, 0.14), 0 14px 36px rgba(1, 1, 1, 0.65)",
        transform: `scale(${s.toFixed(3)})`,
        opacity: interpolate(pop, [0, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {(state === "listening" || state === "handsfree" || state === "command") && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            height: 28,
          }}
        >
          {Array.from({ length: BAR_COUNT }).map((_, i) => {
            const centerWeight = 1 - Math.abs(i - 3.5) / 4.2;
            const wave =
              0.35 +
              0.65 * Math.abs(Math.sin(frame * 0.26 + i * 0.85)) *
                (0.55 + 0.45 * Math.cos(frame * 0.13 + i * 0.4));
            const h = 5 + wave * centerWeight * 22;
            return (
              <div
                key={i}
                style={{
                  width: 3.5,
                  height: Number(h.toFixed(1)),
                  borderRadius: 2,
                  backgroundColor: barColor,
                }}
              />
            );
          })}
        </div>
      )}

      {state === "handsfree" && (
        <span
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: "#F2F2F0",
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "0.02em",
          }}
        >
          {timerText}
        </span>
      )}

      {state === "writing" && (
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          {[0, 1, 2].map((dot) => {
            const pulse = 0.35 + 0.65 * Math.max(0, Math.sin(frame * 0.25 - dot * 1.1));
            const ty = -3 * Math.max(0, Math.sin(frame * 0.25 - dot * 1.1));
            return (
              <div
                key={dot}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "#C8C8C8",
                  opacity: pulse,
                  transform: `translateY(${ty.toFixed(1)}px)`,
                }}
              />
            );
          })}
        </div>
      )}

      {state === "done" && (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#3BB273" strokeWidth="2" />
          <path
            d="M7.5 12.4L10.6 15.5L16.8 9"
            stroke="#3BB273"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {state === "alert" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#D65A5A" strokeWidth="2" />
          <path d="M12 7.5V13" stroke="#D65A5A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="1.2" fill="#D65A5A" />
        </svg>
      )}

      {state === "idle" && (
        <div
          style={{
            width: 34,
            height: 4,
            borderRadius: 4,
            backgroundColor: "#818181",
          }}
        />
      )}

      {label && (
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color:
              state === "command"
                ? "#5CA4D6"
                : state === "done"
                  ? "#3BB273"
                  : state === "alert"
                    ? "#D65A5A"
                    : "#C8C8C8",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
