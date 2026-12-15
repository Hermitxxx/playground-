// Phase 1 — Brand Stinger & Main Topic Reveal (16.40s -> 34.45s | 542 frames @ 30fps)
// Beat 1A (0-182):   Obsidian Stinger "MYNA" ShinyText -> Asymmetric GitHub README receipt zoom
// Beat 1B (182-413): Real-time gold highlighter sweeps on github-readme.jpg + Wispr $15/mo vs Myna $0
// Beat 1C (413-542): Name origin — Myna mascot crop + silver acoustic echo waveform
import React from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioStage } from "../components/ui/StudioStage";
import { BrowserFrame } from "../components/ui/BrowserFrame";
import {
  GlareHover,
  ShinyText,
  SplitText,
  SpotlightCard,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

export const Phase1Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isStinger = frame < 44;
  const is1C = frame >= 413;

  // Stinger entrance
  const stingerIn = spring({ frame, fps, config: SPRINGS.editorial });
  const stingerOut = interpolate(frame, [34, 44], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1A/1B GitHub README receipt zoom & pan
  const frameIn = spring({ frame: frame - 44, fps, config: SPRINGS.editorial });
  const zoomScale = interpolate(frame, [44, 175, 220, 395], [1.0, 1.06, 1.24, 1.28], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [160, 230], [0, -68], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Highlighter sweeps directly on the README screenshot during 1B (182 -> 413)
  const highlightWispr = interpolate(frame, [196, 232], [0, 100], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const highlightFree = interpolate(frame, [285, 325], [0, 100], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Comparison reveal in 1B
  const compareIn = spring({ frame: frame - 190, fps, config: SPRINGS.editorial });

  // 1C mascot reveal
  const f1C = frame - 413;
  const mascotIn = spring({ frame: f1C, fps, config: SPRINGS.editorial });

  if (isStinger) {
    return (
      <StudioStage>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            opacity: stingerIn * stingerOut,
            transform: `scale(${interpolate(stingerIn, [0, 1], [0.95, 1]).toFixed(3)})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: COLORS.cashmere,
            }}
          >
            OPEN SOURCE  ·  MIT LICENSE
          </div>
          <ShinyText
            text="MYNA"
            startFrame={0}
            cycleFrames={44}
            baseColor="#B8B8B8"
            shineColor="#FFFFFF"
            style={{
              fontFamily: FONTS.display,
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: "0.22em",
              paddingLeft: "0.22em",
            }}
          />
          <div
            style={{
              width: 140,
              height: 2,
              backgroundColor: COLORS.mynaGold,
              marginTop: 4,
            }}
          />
        </div>
      </StudioStage>
    );
  }

  return (
    <StudioStage
      eyebrow="01  MEET MYNA"
      chapterIndex={1}
      footnote="Source: github.com/swole/myna"
    >
      {!is1C ? (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.86fr 1.14fr",
            gap: 44,
            alignItems: "center",
          }}
        >
          {/* Left Editorial Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: COLORS.mynaGold,
              }}
            >
              WINDOWS 10 & 11  ·  MIT LICENSE
            </div>

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 62,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: COLORS.foilWhite,
              }}
            >
              <SplitText
                text="Voice typing on GitHub. Zero paywall."
                startFrame={46}
                staggerFrames={3}
                highlightWords={{ GitHub: COLORS.mynaGold }}
              />
            </div>

            {/* 2-row asymmetric comparison card appearing in Beat 1B */}
            <div
              style={{
                marginTop: 8,
                opacity: compareIn,
                transform: `translateY(${interpolate(compareIn, [0, 1], [18, 0]).toFixed(2)}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 22px",
                  borderRadius: 12,
                  backgroundColor: "#111113",
                  border: `1px solid ${COLORS.hairline}`,
                }}
              >
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600, color: COLORS.cashmere }}>
                    Wispr Flow
                  </div>
                  <div style={{ fontSize: 15, color: COLORS.mutedInk, marginTop: 2 }}>
                    Closed subscription
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 28,
                    fontWeight: 600,
                    color: COLORS.alertCoral,
                    textDecoration: "line-through",
                  }}
                >
                  $15/mo
                </div>
              </div>

              <SpotlightCard
                padding="20px 22px"
                borderRadius={12}
                borderColor={COLORS.mynaGoldBorder}
                accentColor="rgba(217, 168, 52, 0.14)"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.foilWhite }}>
                      Myna
                    </div>
                    <div style={{ fontSize: 15, color: COLORS.platinum, marginTop: 2 }}>
                      MIT open-source · Groq free tier
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 36,
                      fontWeight: 700,
                      color: COLORS.mynaGold,
                    }}
                  >
                    $0
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Right: Real GitHub README Primary-Source Receipt */}
          <div
            style={{
              opacity: frameIn,
              transform: `translateY(${interpolate(frameIn, [0, 1], [24, 0]).toFixed(2)}px)`,
            }}
          >
            <GlareHover startFrame={56} durationFrames={38} borderRadius={16}>
              <BrowserFrame
                title="github.com/swole/myna"
                url="github.com/swole/myna — README.md"
                badge="MIT LICENSE"
                badgeColor={COLORS.mynaGold}
                bodyStyle={{ height: 590, backgroundColor: "#0D1117" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transform: `scale(${zoomScale.toFixed(3)}) translateY(${panY.toFixed(1)}px)`,
                    transformOrigin: "50% 42%",
                  }}
                >
                  <Img
                    src={staticFile("assets/github-readme.jpg")}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center",
                      display: "block",
                    }}
                  />

                  {/* Highlighter band 1: Wispr Flow $15/mo comparison */}
                  {highlightWispr > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "11%",
                        top: "61.5%",
                        height: 28,
                        width: `${(highlightWispr * 0.72).toFixed(1)}%`,
                        backgroundColor: "rgba(217, 168, 52, 0.28)",
                        borderLeft: `3px solid ${COLORS.mynaGold}`,
                        borderRadius: 4,
                      }}
                    />
                  )}

                  {/* Highlighter band 2: Free / Groq free tier */}
                  {highlightFree > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "11%",
                        top: "68.5%",
                        height: 28,
                        width: `${(highlightFree * 0.76).toFixed(1)}%`,
                        backgroundColor: "rgba(59, 178, 115, 0.26)",
                        borderLeft: `3px solid ${COLORS.successSage}`,
                        borderRadius: 4,
                      }}
                    />
                  )}
                </div>
              </BrowserFrame>
            </GlareHover>
          </div>
        </div>
      ) : (
        /* Beat 1C: Name Origin — Myna Bird + Acoustic Waveform Echo */
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 56,
            alignItems: "center",
            opacity: mascotIn,
            transform: `translateY(${interpolate(mascotIn, [0, 1], [20, 0]).toFixed(2)}px)`,
          }}
        >
          <SpotlightCard padding={24} borderRadius={18}>
            <div
              style={{
                height: 400,
                borderRadius: 12,
                overflow: "hidden",
                border: `1px solid ${COLORS.hairline}`,
                backgroundColor: "#FFC93C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 440,
                  height: 360,
                  overflow: "hidden",
                  transform: `scale(${interpolate(f1C, [0, 120], [1.0, 1.07], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }).toFixed(3)})`,
                }}
              >
                <Img
                  src={staticFile("assets/banner.png")}
                  style={{
                    position: "absolute",
                    left: -662,
                    top: -20,
                    width: 1152,
                    height: 403,
                    maxWidth: "none",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </SpotlightCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: COLORS.mynaGold,
              }}
            >
              WHY THE NAME &quot;MYNA&quot;?
            </div>

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 58,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: COLORS.foilWhite,
              }}
            >
              The bird famous for copying human speech.
            </div>

            {/* Clean deterministic silver waveform echo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 64,
                marginTop: 8,
              }}
            >
              {Array.from({ length: 28 }).map((_, i) => {
                const wave =
                  0.22 +
                  0.78 *
                    Math.abs(Math.sin(f1C * 0.22 - i * 0.35)) *
                    Math.sin((i / 27) * Math.PI);
                return (
                  <div
                    key={i}
                    style={{
                      width: 6,
                      height: Math.max(8, Math.round(wave * 56)),
                      borderRadius: 3,
                      backgroundColor: i > 18 ? COLORS.mynaGold : COLORS.platinum,
                      opacity: 0.45 + wave * 0.55,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </StudioStage>
  );
};
