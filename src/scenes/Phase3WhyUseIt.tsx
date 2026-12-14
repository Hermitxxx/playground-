// Phase 3 — Why Use It (93.55s -> 149.65s | 1683 frames @ 30fps)
// Avoids 3-equal-card grids by giving each pillar its own dedicated asymmetric architectural scene:
// Beat 3A (0-818):     Pillar 1 — Actually Free (Groq Free Tier: 8 hrs/day, ~150/day, fallback pipeline)
// Beat 3B (818-1389):  Pillar 2 — Local-First Privacy (0 servers/accounts/analytics, Win Cred Manager, screen-share hidden)
// Beat 3C (1389-1683): Pillar 3 — Lightweight (~20 MB idle RAM) & MIT Open Source folder tree
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { StudioStage } from "../components/ui/StudioStage";
import { SvgConnector } from "../components/ui/SvgConnector";
import {
  AnimatedList,
  BlurText,
  CountUp,
  DecryptedText,
  GlareHover,
  SpotlightCard,
  StatusMark,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

const PRIVACY_ITEMS = [
  {
    id: "servers",
    title: "No Backend Servers",
    subtitle: "Audio goes straight from your PC to Groq — zero middleman",
    badge: "0 SERVERS",
    badgeColor: COLORS.successSage,
  },
  {
    id: "account",
    title: "No Account or Analytics",
    subtitle: "Zero login walls, zero telemetry, zero tracking",
    badge: "VERIFIED",
    badgeColor: COLORS.successSage,
  },
  {
    id: "private",
    title: "Encrypted Local History & Private Mode",
    subtitle: "Tied to your Windows user account — or save nothing at all",
    badge: "LOCAL ONLY",
    badgeColor: COLORS.successSage,
  },
  {
    id: "screenshare",
    title: "Hidden From Screen Shares",
    subtitle: "Floating Myna bar stays invisible on recordings & calls by default",
    badge: "DEFAULT ON",
    badgeColor: COLORS.successSage,
  },
];

const SOURCE_FILES = [
  { file: "app.py", role: "Entry point & tray lifecycle" },
  { file: "hotkeys.py", role: "Global Ctrl + Win & Command hooks" },
  { file: "audio.py", role: "Low-overhead local mic capture" },
  { file: "stt.py", role: "Groq Whisper large-v3 turbo client" },
  { file: "cleanup.py", role: "Open-model transcript cleanup" },
  { file: "command.py", role: "Selection-aware rewrite engine" },
];

export const Phase3WhyUseIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 818 ? "3A" : frame < 1389 ? "3B" : "3C";

  // 3A timings
  const showFallback = frame >= 610;
  const fallbackIn = spring({ frame: frame - 610, fps, config: SPRINGS.editorial });

  // 3B timings (818..1389)
  const f3B = frame - 818;
  const activePrivacyIdx =
    f3B < 140 ? 0 : f3B < 260 ? 1 : f3B < 410 ? 2 : 3;

  // 3C timings (1389..1683)
  const f3C = frame - 1389;
  const card3C = spring({ frame: f3C, fps, config: SPRINGS.editorial });

  return (
    <StudioStage
      eyebrow={`03  WHY USE MYNA  ·  ${
        beat === "3A"
          ? "PILLAR 01  —  ACTUALLY FREE"
          : beat === "3B"
            ? "PILLAR 02  —  LOCAL-FIRST PRIVACY"
            : "PILLAR 03  —  LIGHTWEIGHT & OPEN"
      }`}
      chapterIndex={3}
      footnote={
        beat === "3A"
          ? "Source: console.groq.com/docs/rate-limits  ·  github.com/swole/myna"
          : "Source: github.com/swole/myna (MIT License)"
      }
    >
      {/* BEAT 3A: Groq Free Tier Architecture & Real Limits */}
      {beat === "3A" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.92fr 1.08fr",
            gap: 54,
            alignItems: "center",
          }}
        >
          {/* Left: Bold Tabular Metrics separated by 1px Platinum hairlines */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              <BlurText text="Actually free. No credit card." startFrame={80} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 6 }}>
              <div style={{ paddingTop: 22, borderTop: `1px solid ${COLORS.hairline}` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <CountUp
                    from={0}
                    to={8}
                    startFrame={385}
                    durationFrames={28}
                    suffix=" hrs"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 66,
                      fontWeight: 700,
                      color: COLORS.mynaGold,
                    }}
                  />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 22, color: COLORS.platinum }}>
                    / day
                  </span>
                </div>
                <div style={{ fontSize: 19, color: COLORS.cashmere, marginTop: 4 }}>
                  Speech-to-text via Groq Whisper large-v3 turbo
                </div>
              </div>

              <div style={{ paddingTop: 22, borderTop: `1px solid ${COLORS.hairline}` }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <CountUp
                    from={0}
                    to={150}
                    startFrame={450}
                    durationFrames={30}
                    prefix="~"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 66,
                      fontWeight: 700,
                      color: COLORS.foilWhite,
                    }}
                  />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 22, color: COLORS.platinum }}>
                    / day
                  </span>
                </div>
                <div style={{ fontSize: 19, color: COLORS.cashmere, marginTop: 4 }}>
                  AI cleaned-up dictations on Groq&apos;s free tier
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean Architectural Pipeline */}
          <GlareHover startFrame={160} durationFrames={42} borderRadius={18}>
            <SpotlightCard padding={34} borderRadius={18}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  letterSpacing: "0.18em",
                  color: COLORS.cashmere,
                  marginBottom: 24,
                }}
              >
                GROQ FREE TIER PIPELINE
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 0 }}>
                {/* Node 1 */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 12,
                    backgroundColor: "#1A1A1E",
                    border: `1px solid ${COLORS.hairlineStrong}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 600 }}>1. Your Windows Mic</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.platinum }}>
                    LOCAL CAPTURE
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  <SvgConnector
                    width={40}
                    height={36}
                    d="M20 0 L20 34"
                    pathLength={36}
                    startFrame={200}
                    durationFrames={18}
                    endPoint={{ x: 20, y: 32 }}
                  />
                </div>

                {/* Node 2 */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 12,
                    backgroundColor: "#1A1A1E",
                    border: `1px solid ${COLORS.mynaGoldBorder}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 600 }}>2. Whisper large-v3 turbo</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.mynaGold }}>
                    UP TO 8 HRS / DAY
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  <SvgConnector
                    width={40}
                    height={36}
                    d="M20 0 L20 34"
                    pathLength={36}
                    startFrame={260}
                    durationFrames={18}
                    endPoint={{ x: 20, y: 32 }}
                  />
                </div>

                {/* Node 3 */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 12,
                    backgroundColor: "#1A1A1E",
                    border: `1px solid ${COLORS.hairlineStrong}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 600 }}>3. Open Cleanup Models</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.platinum }}>
                    gpt-oss-120b → 20b
                  </span>
                </div>

                {/* Graceful Fallback Strip */}
                <div
                  style={{
                    marginTop: 22,
                    padding: "16px 20px",
                    borderRadius: 12,
                    backgroundColor: showFallback ? "rgba(59, 178, 115, 0.10)" : "#121215",
                    border: `1px solid ${showFallback ? COLORS.successSage : COLORS.hairline}`,
                    opacity: showFallback ? fallbackIn : 0.45,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      letterSpacing: "0.14em",
                      color: COLORS.successSage,
                      marginBottom: 4,
                    }}
                  >
                    GRACEFUL FALLBACK IF DAILY CLEANUP LIMIT HIT
                  </div>
                  <div style={{ fontSize: 17, color: COLORS.foilWhite }}>
                    Still types accurate, punctuated speech directly until reset.
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </GlareHover>
        </div>
      )}

      {/* BEAT 3B: Privacy Shield & Local Encryption */}
      {beat === "3B" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.86fr 1.14fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Left: Local-PC Encrypted Vault Card */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              <BlurText text="Built for local-first privacy." startFrame={822} />
            </div>

            <SpotlightCard padding={28} borderRadius={16} borderColor="rgba(59, 178, 115, 0.35)">
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  letterSpacing: "0.18em",
                  color: COLORS.successSage,
                  marginBottom: 14,
                }}
              >
                WINDOWS CREDENTIAL MANAGER
              </div>

              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: 10,
                  backgroundColor: "#0E0E10",
                  border: `1px solid ${COLORS.hairline}`,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: COLORS.foilWhite,
                }}
              >
                <DecryptedText
                  text="GROQ_KEY · OS-VAULT-LOCKED"
                  startFrame={1010}
                  framesPerChar={2}
                  seed="cred-vault"
                />
              </div>

              <div
                style={{
                  marginTop: 18,
                  fontSize: 17,
                  lineHeight: 1.5,
                  color: COLORS.platinum,
                }}
              >
                Dictation history is encrypted directly to your Windows user profile.
              </div>
            </SpotlightCard>
          </div>

          {/* Right: 4-Badge Privacy Shield Checklist */}
          <AnimatedList
            items={PRIVACY_ITEMS.map((item, i) => ({
              ...item,
              rightSlot: (
                <StatusMark
                  startFrame={870 + i * 115}
                  durationFrames={16}
                  size={26}
                  color={COLORS.successSage}
                />
              ),
            }))}
            activeIndex={activePrivacyIdx}
            startFrame={832}
            staggerFrames={10}
            accentColor={COLORS.successSage}
          />
        </div>
      )}

      {/* BEAT 3C: Lightweight (~20 MB Idle) & MIT Inspectable Source */}
      {beat === "3C" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.92fr 1.08fr",
            gap: 48,
            alignItems: "center",
            opacity: card3C,
            transform: `translateY(${interpolate(card3C, [0, 1], [18, 0]).toFixed(2)}px)`,
          }}
        >
          {/* Left: Obsidian Task Manager Footprint */}
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Stays out of your way.
            </div>

            <SpotlightCard padding={30} borderRadius={16} borderColor={COLORS.mynaGoldBorder}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  letterSpacing: "0.16em",
                  color: COLORS.cashmere,
                  marginBottom: 18,
                }}
              >
                IDLE MEMORY FOOTPRINT
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <CountUp
                  from={240}
                  to={20}
                  startFrame={1435}
                  durationFrames={34}
                  prefix="~"
                  suffix=" MB"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 72,
                    fontWeight: 700,
                    color: COLORS.mynaGold,
                  }}
                />
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.platinum }}>
                  RAM
                </span>
              </div>

              <div
                style={{
                  marginTop: 18,
                  paddingTop: 14,
                  borderTop: `1px solid ${COLORS.hairline}`,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: COLORS.platinum,
                }}
              >
                Python 3.12+  ·  PySide6  ·  Zero Electron bloat
              </div>
            </SpotlightCard>
          </div>

          {/* Right: Inspectable MIT Source Tree */}
          <SpotlightCard padding={30} borderRadius={16}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 18,
                paddingBottom: 12,
                borderBottom: `1px solid ${COLORS.hairline}`,
                fontFamily: FONTS.mono,
                fontSize: 14,
              }}
            >
              <span style={{ color: COLORS.foilWhite }}>swole / myna / myna</span>
              <span style={{ color: COLORS.mynaGold }}>MIT LICENSE</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {SOURCE_FILES.map((row, idx) => {
                const rowIn = spring({
                  frame: f3C - 40 - idx * 8,
                  fps,
                  config: SPRINGS.editorial,
                });
                return (
                  <div
                    key={row.file}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderRadius: 8,
                      backgroundColor: "#111114",
                      border: `1px solid ${COLORS.hairline}`,
                      opacity: rowIn,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 600,
                        color: COLORS.foilWhite,
                      }}
                    >
                      {row.file}
                    </span>
                    <span style={{ fontSize: 16, color: COLORS.cashmere }}>{row.role}</span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      )}
    </StudioStage>
  );
};
