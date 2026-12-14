// Opaque obsidian studio stage modeled on brand-identity.jpeg & brand-identity2.jpg.
// Always paints a solid #09090B root framebuffer to prevent Android Chromium tile ghosting.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, LAYOUT } from "../../theme/tokens";
import { FONTS } from "../../theme/fonts";

export interface StudioStageProps {
  eyebrow?: string;
  chapterIndex?: number;
  totalChapters?: number;
  footnote?: string;
  children: React.ReactNode;
}

export const StudioStage: React.FC<StudioStageProps> = ({
  eyebrow,
  chapterIndex,
  totalChapters = 6,
  footnote,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        fontFamily: FONTS.body,
        color: COLORS.foilWhite,
        overflow: "hidden",
      }}
    >
      {/* Top-right soft directional studio key light (pure CSS radial gradient, zero WebGL) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(1080px circle at 84% 10%, rgba(200, 200, 200, 0.085) 0%, rgba(200, 200, 200, 0.025) 38%, transparent 72%)",
        }}
      />

      {/* Subtle architectural vignette anchoring bottom-left shadow depth */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(960px circle at 10% 94%, rgba(1, 1, 1, 0.45) 0%, transparent 65%)",
        }}
      />

      {/* Safe content container */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.safeTop,
          left: LAYOUT.safeX,
          right: LAYOUT.safeX,
          bottom: LAYOUT.safeBottom,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {(eyebrow || chapterIndex !== undefined) && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 28,
              paddingBottom: 14,
              borderBottom: `1px solid ${COLORS.hairline}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.platinum,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: COLORS.mynaGold,
                  display: "inline-block",
                }}
              />
              {eyebrow}
            </div>

            {chapterIndex !== undefined && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {Array.from({ length: totalChapters }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === chapterIndex ? 28 : 10,
                      height: 3,
                      borderRadius: 2,
                      backgroundColor:
                        i === chapterIndex
                          ? COLORS.mynaGold
                          : i < chapterIndex
                            ? COLORS.platinum
                            : "rgba(200, 200, 200, 0.18)",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column" }}>
          {children}
        </div>
      </div>

      {/* Optional bottom-left primary source receipt */}
      {footnote && (
        <div
          style={{
            position: "absolute",
            left: LAYOUT.safeX,
            bottom: 34,
            fontFamily: FONTS.mono,
            fontSize: 14,
            letterSpacing: "0.04em",
            color: COLORS.cashmere,
          }}
        >
          {footnote}
        </div>
      )}
    </AbsoluteFill>
  );
};
