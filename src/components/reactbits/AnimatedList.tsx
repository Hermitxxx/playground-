// Refactored from @react-bits/AnimatedList-TS-CSS for deterministic Remotion frame rendering.
// Upstream rAF + CSS transition + backdrop-filter stripped completely for Android tile safety.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface AnimatedListItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  rightSlot?: React.ReactNode;
}

export interface AnimatedListProps {
  items: AnimatedListItem[];
  activeIndex: number;
  startFrame?: number;
  staggerFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const AnimatedList: React.FC<AnimatedListProps> = ({
  items,
  activeIndex,
  startFrame = 0,
  staggerFrames = 6,
  accentColor = "#D9A834",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const enter = spring({
          frame: frame - startFrame - idx * staggerFrames,
          fps,
          config: { damping: 24, stiffness: 120, mass: 0.9 },
        });
        const y = interpolate(enter, [0, 1], [18, 0]);
        const isActive = idx === activeIndex;
        const isPast = idx < activeIndex;

        return (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "16px 20px",
              borderRadius: 12,
              backgroundColor: isActive ? "#1E1E22" : "#121214",
              border: isActive
                ? `1px solid ${accentColor}`
                : "1px solid rgba(200, 200, 200, 0.11)",
              opacity: enter * (isActive ? 1 : isPast ? 0.72 : 0.44),
              transform: `translateY(${y.toFixed(2)}px)`,
              boxShadow: isActive
                ? "inset 0 1px 0 rgba(242, 242, 240, 0.14)"
                : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 3,
                  height: 30,
                  borderRadius: 2,
                  backgroundColor: isActive
                    ? accentColor
                    : isPast
                      ? "#3BB273"
                      : "#333338",
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    color: isActive ? "#F2F2F0" : "#C8C8C8",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </div>
                {item.subtitle && (
                  <div
                    style={{
                      fontSize: 15,
                      color: "#818181",
                      marginTop: 3,
                    }}
                  >
                    {item.subtitle}
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {item.badge && (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "5px 10px",
                    borderRadius: 6,
                    color: item.badgeColor ?? (isActive ? accentColor : "#818181"),
                    backgroundColor: "#1A1A1E",
                    border: "1px solid rgba(200, 200, 200, 0.12)",
                  }}
                >
                  {item.badge}
                </span>
              )}
              {item.rightSlot}
            </div>
          </div>
        );
      })}
    </div>
  );
};
