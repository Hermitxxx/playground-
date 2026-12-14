// Framed obsidian editorial window for real screenshots & primary-source receipts.
import React from "react";
import { COLORS } from "../../theme/tokens";
import { FONTS } from "../../theme/fonts";

export interface BrowserFrameProps {
  title: string;
  url?: string;
  badge?: string;
  badgeColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  title,
  url,
  badge,
  badgeColor = COLORS.mynaGold,
  children,
  style,
  bodyStyle,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: COLORS.surface,
        border: `1px solid ${COLORS.hairline}`,
        boxShadow:
          "inset 0 1px 0 rgba(242, 242, 240, 0.12), 0 28px 64px rgba(1, 1, 1, 0.65)",
        ...style,
      }}
    >
      {/* Minimal monochrome obsidian chrome header */}
      <div
        style={{
          height: 44,
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#111113",
          borderBottom: `1px solid ${COLORS.hairline}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#3A3A40" }} />
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#3A3A40" }} />
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#3A3A40" }} />
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: COLORS.platinum,
              letterSpacing: "0.02em",
            }}
          >
            {url ?? title}
          </span>
        </div>

        {badge && (
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: badgeColor,
              padding: "3px 9px",
              borderRadius: 6,
              backgroundColor: "#1A1A1E",
              border: `1px solid ${COLORS.hairline}`,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div style={{ position: "relative", flex: 1, overflow: "hidden", ...bodyStyle }}>
        {children}
      </div>
    </div>
  );
};
