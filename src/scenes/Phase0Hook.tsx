// Phase 0 — Triple Hook (0.00s -> 16.40s | 492 frames @ 30fps)
// Beat 0A (0-108):   "$15/mo" -> crimson strike -> "$0" + Myna bird seal from banner.png
// Beat 0B (108-300): "[Ctrl] + [Win]" depress -> VoicePill active -> TextType live dictation
// Beat 0C (300-492): RotatingText app header swap (Slack/Gmail/VS Code/ChatGPT) -> "$0 FOREVER"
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
import { Keycap } from "../components/ui/Keycap";
import {
  CountUp,
  GlareHover,
  RotatingText,
  SplitText,
  SpotlightCard,
  TextType,
  VoicePill,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

const APP_LIST = ["Slack", "Gmail", "VS Code", "ChatGPT", "Anywhere"];

export const Phase0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat visibility windows
  const is0A = frame < 108;
  const is0B = frame >= 108 && frame < 300;
  const is0C = frame >= 300;

  // 0A animations
  const card0A = spring({ frame, fps, config: SPRINGS.editorial });
  const strikeWidth = interpolate(frame, [46, 62], [0, 100], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zeroPop = spring({ frame: frame - 64, fps, config: SPRINGS.tactile });

  // 0B animations
  const f0B = frame - 108;
  const card0B = spring({ frame: f0B, fps, config: SPRINGS.editorial });
  const pillState0B = f0B < 10 ? "idle" : f0B < 92 ? "listening" : f0B < 118 ? "writing" : "done";

  // 0C animations
  const f0C = frame - 300;
  const zeroStamp = spring({ frame: f0C - 134, fps, config: SPRINGS.tactile });

  return (
    <StudioStage eyebrow="WINDOWS VOICE TYPING  ·  OPEN SOURCE" chapterIndex={0}>
      {/* BEAT 0A: Opening Hook ($15/mo -> $0 + Myna Seal) */}
      {is0A && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.cashmere,
              }}
            >
              VOICE TO TEXT  ·  NO SUBSCRIPTION
            </div>

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 70,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: COLORS.foilWhite,
              }}
            >
              <SplitText
                text="This tiny bird replaced a $15/mo app."
                startFrame={2}
                staggerFrames={3}
                highlightWords={{ bird: COLORS.mynaGold }}
              />
            </div>

            {/* Price transformation strip: $15/mo struck -> $0 */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 36,
                marginTop: 12,
                paddingTop: 26,
                borderTop: `1px solid ${COLORS.hairline}`,
              }}
            >
              <div style={{ position: "relative", display: "inline-flex", alignItems: "baseline" }}>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 56,
                    fontWeight: 600,
                    color: frame >= 52 ? COLORS.cashmere : COLORS.foilWhite,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  $15
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    color: COLORS.cashmere,
                    marginLeft: 4,
                  }}
                >
                  /mo
                </span>
                {/* Crimson slash */}
                <div
                  style={{
                    position: "absolute",
                    left: -6,
                    top: "52%",
                    height: 5,
                    width: `${strikeWidth}%`,
                    backgroundColor: COLORS.alertCoral,
                    borderRadius: 4,
                    transform: "rotate(-7deg)",
                  }}
                />
              </div>

              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  color: COLORS.cashmere,
                  opacity: zeroPop,
                }}
              >
                →
              </span>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: 10,
                  opacity: zeroPop,
                  transform: `scale(${interpolate(zeroPop, [0, 1], [0.85, 1]).toFixed(3)})`,
                }}
              >
                <CountUp
                  from={15}
                  to={0}
                  startFrame={60}
                  durationFrames={20}
                  prefix="$"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 78,
                    fontWeight: 700,
                    color: COLORS.mynaGold,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: COLORS.platinum,
                  }}
                >
                  FOREVER
                </span>
              </div>
            </div>
          </div>

          {/* Right: Matte Obsidian Proof Card displaying banner.png */}
          <div
            style={{
              opacity: card0A,
              transform: `translateY(${interpolate(card0A, [0, 1], [28, 0]).toFixed(2)}px)`,
            }}
          >
            <GlareHover startFrame={20} durationFrames={36} borderRadius={18}>
              <SpotlightCard padding={20} borderRadius={18}>
                <div
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `1px solid ${COLORS.hairline}`,
                    backgroundColor: "#FFC93C",
                    padding: "36px 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Img
                    src={staticFile("assets/banner.png")}
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  style={{
                    marginTop: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                  }}
                >
                  <span style={{ color: COLORS.platinum }}>github.com/swole/myna</span>
                  <span style={{ color: COLORS.mynaGold, fontWeight: 600 }}>MIT LICENSE</span>
                </div>
              </SpotlightCard>
            </GlareHover>
          </div>
        </div>
      )}

      {/* BEAT 0B: Hold Two Keys, Talk, Let Go -> Clean Text */}
      {is0B && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.85fr 1.15fr",
            gap: 52,
            alignItems: "center",
          }}
        >
          {/* Left: Hardware Keycaps + Live VoicePill */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
              opacity: card0B,
              transform: `translateY(${interpolate(card0B, [0, 1], [22, 0]).toFixed(2)}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: COLORS.foilWhite,
              }}
            >
              Hold two keys.
              <br />
              <span style={{ color: COLORS.mynaGold }}>Talk. Let go.</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Keycap label="Ctrl" pressFrame={8} releaseFrame={96} />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  color: COLORS.cashmere,
                }}
              >
                +
              </span>
              <Keycap label="Win" pressFrame={8} releaseFrame={96} />
            </div>

            <div>
              <VoicePill
                state={pillState0B}
                startFrame={6}
                label={
                  pillState0B === "listening"
                    ? "Listening"
                    : pillState0B === "writing"
                      ? "Cleaning"
                      : pillState0B === "done"
                        ? "Typed"
                        : "Ready"
                }
                scale={1.08}
              />
            </div>
          </div>

          {/* Right: Minimal Obsidian Cursor Target Box */}
          <SpotlightCard padding={34} borderRadius={18}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 22,
                paddingBottom: 14,
                borderBottom: `1px solid ${COLORS.hairline}`,
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: COLORS.cashmere,
              }}
            >
              <span>ACTIVE CURSOR TARGET</span>
              <span style={{ color: f0B >= 118 ? COLORS.successSage : COLORS.mynaGold }}>
                {f0B >= 118 ? "PUNCTUATED & READY" : "RECEIVING SPEECH"}
              </span>
            </div>

            <div
              style={{
                minHeight: 220,
                fontFamily: FONTS.body,
                fontSize: 34,
                fontWeight: 500,
                lineHeight: 1.48,
                color: COLORS.foilWhite,
                letterSpacing: "-0.01em",
              }}
            >
              <TextType
                text="Clean, punctuated text appears wherever your cursor is — without touching the keyboard."
                startFrame={88}
                charsPerFrame={1.15}
                cursorColor={COLORS.mynaGold}
              />
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* BEAT 0C: Rapid App Switcher -> $0 FOREVER */}
      {is0C && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 36,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: COLORS.cashmere,
            }}
          >
            TYPES STRAIGHT INTO EVERY WINDOWS APP
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              fontFamily: FONTS.display,
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <span style={{ color: COLORS.platinum }}>Works in</span>
            <RotatingText
              words={APP_LIST}
              startFrame={0}
              stepFrames={24}
              style={{ color: COLORS.mynaGold }}
            />
          </div>

          {/* Subtle app indicator strip */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {APP_LIST.slice(0, 4).map((app, i) => {
              const activeIdx = Math.min(4, Math.floor(f0C / 24));
              const isCurrent = activeIdx === i || activeIdx === 4;
              return (
                <div
                  key={app}
                  style={{
                    padding: "10px 20px",
                    borderRadius: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 500,
                    backgroundColor: isCurrent ? "#1E1E22" : "#121215",
                    border: `1px solid ${isCurrent ? COLORS.mynaGoldBorder : COLORS.hairline}`,
                    color: isCurrent ? COLORS.foilWhite : COLORS.cashmere,
                  }}
                >
                  {app}
                </div>
              );
            })}
          </div>

          {/* Closing zero-dollar stamp */}
          <div
            style={{
              marginTop: 14,
              paddingTop: 28,
              borderTop: `1px solid ${COLORS.hairline}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: zeroStamp,
              transform: `translateY(${interpolate(zeroStamp, [0, 1], [18, 0]).toFixed(2)}px)`,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: COLORS.foilWhite,
              }}
            >
              And it costs{" "}
              <span style={{ color: COLORS.mynaGold }}>$0.</span>
            </span>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                letterSpacing: "0.18em",
                color: COLORS.platinum,
                padding: "12px 22px",
                borderRadius: 10,
                backgroundColor: COLORS.surface,
                border: `1px solid ${COLORS.hairlineStrong}`,
              }}
            >
              FREE  ·  OPEN SOURCE
            </span>
          </div>
        </div>
      )}
    </StudioStage>
  );
};
