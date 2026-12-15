// Phase 6 — Outro (227.70s -> 240.00s | 369 frames @ 30fps)
// Modeled directly on brand-identity.jpeg: matte obsidian studio light, wide-tracked silver caps,
// ShinyText wordmark, cropped Myna mascot badge, github.com/swole/myna, quiet fade to #09090B.
import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioStage } from "../components/ui/StudioStage";
import { GlareHover, ShinyText, SpotlightCard } from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

export const Phase6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.editorial });
  const linkEnter = spring({ frame: frame - 85, fps, config: SPRINGS.editorial });
  const fadeOut = interpolate(frame, [324, 369], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioStage>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          opacity: enter * fadeOut,
          transform: `translateY(${interpolate(enter, [0, 1], [18, 0]).toFixed(2)}px)`,
        }}
      >
        {/* Framed Mascot Emblem */}
        <GlareHover startFrame={16} durationFrames={40} borderRadius={20}>
          <SpotlightCard padding={10} borderRadius={20} borderColor={COLORS.mynaGoldBorder}>
            <div
              style={{
                position: "relative",
                width: 112,
                height: 112,
                borderRadius: 14,
                overflow: "hidden",
                backgroundColor: "#FFC93C",
              }}
            >
              <Img
                src={staticFile("assets/banner.png")}
                style={{
                  position: "absolute",
                  left: -183,
                  top: 2,
                  width: 312,
                  height: 109,
                  maxWidth: "none",
                  display: "block",
                }}
              />
            </div>
          </SpotlightCard>
        </GlareHover>

        {/* Brand Wordmark Lockup */}
        <ShinyText
          text="MYNA"
          startFrame={8}
          cycleFrames={90}
          baseColor="#C8C8C8"
          shineColor="#FFFFFF"
          style={{
            fontFamily: FONTS.display,
            fontSize: 116,
            fontWeight: 700,
            letterSpacing: "0.24em",
            paddingLeft: "0.24em",
            lineHeight: 1,
          }}
        />

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            color: COLORS.platinum,
          }}
        >
          HOLD TWO KEYS  ·  TALK  ·  LET GO
        </div>

        <div
          style={{
            fontSize: 22,
            color: COLORS.cashmere,
            letterSpacing: "0.04em",
          }}
        >
          Free · Open-Source · Local-First Privacy
        </div>

        {/* Link Pill */}
        <div
          style={{
            marginTop: 18,
            padding: "16px 34px",
            borderRadius: 12,
            backgroundColor: COLORS.surface,
            border: `1px solid ${COLORS.mynaGoldBorder}`,
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.mynaGold,
            opacity: linkEnter,
            transform: `translateY(${interpolate(linkEnter, [0, 1], [12, 0]).toFixed(2)}px)`,
          }}
        >
          github.com/swole/myna
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            letterSpacing: "0.18em",
            color: COLORS.cashmere,
            textTransform: "uppercase",
            opacity: linkEnter,
          }}
        >
          LINK IN DESCRIPTION
        </div>
      </div>
    </StudioStage>
  );
};
