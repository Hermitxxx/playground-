// Phase 2 — What It Does (34.45s -> 93.55s | 1773 frames @ 30fps)
// Beat 2A (0-467):     Hold Ctrl+Win (push-to-talk), Tap (hands-free), Esc (cancel)
// Beat 2B (467-1025):  Live AI cleanup diff (ums, "no wait, Wednesday", bullet lists)
// Beat 2C (1025-1343): Command mode (Ctrl+Alt+Win, Command Blue pill, live email rewrite from home.png)
// Beat 2D (1343-1566): Context-aware tone per app (AnimatedList + live tone preview)
// Beat 2E (1566-1773): Personal Dictionary (DecryptedText resolving real jargon + StatusMark)
import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioStage } from "../components/ui/StudioStage";
import { Keycap } from "../components/ui/Keycap";
import {
  AnimatedList,
  BlurText,
  DecryptedText,
  SpotlightCard,
  StatusMark,
  TextType,
  VoicePill,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

const TONE_MODES = [
  {
    id: "chat",
    title: "Personal Chats",
    subtitle: "WhatsApp · Messages · Discord",
    badge: "CASUAL",
    sample: "hey running 5 mins late, grab a table and I'll be right there",
  },
  {
    id: "slack",
    title: "Slack & Teams",
    subtitle: "Direct, natural team updates",
    badge: "AS-SPOKEN",
    sample: "Just pushed the fix for the shortcut handler — ready for a quick review.",
  },
  {
    id: "email",
    title: "Gmail & Outlook",
    subtitle: "Clear structure and smooth phrasing",
    badge: "POLISHED",
    sample: "Hi Alex, thanks for sending those notes over. Thursday afternoon works well on my end.",
  },
  {
    id: "docs",
    title: "Docs & Proposals",
    subtitle: "Crisp professional register",
    badge: "FORMAL",
    sample: "Please find the revised Q3 timeline attached for your review prior to Friday's briefing.",
  },
];

const DICT_TERMS = [
  { word: "PySide6", category: "GUI Framework" },
  { word: "Groq", category: "Inference API" },
  { word: "Whisper", category: "Speech Model" },
  { word: "Kubernetes", category: "Infrastructure" },
];

export const Phase2WhatItDoes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sub-beat selector
  const beat =
    frame < 467
      ? "2A"
      : frame < 1025
        ? "2B"
        : frame < 1343
          ? "2C"
          : frame < 1566
            ? "2D"
            : "2E";

  // 2A timing (0..467)
  const mode2A = frame < 245 ? "hold" : frame < 390 ? "tap" : "esc";
  const handsFreeSecs = Math.min(18, Math.max(1, Math.floor((frame - 255) / 10)));

  // 2B timing (467..1025)
  const f2B = frame - 467;
  const strikeProgress = interpolate(f2B, [175, 225], [0, 100], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cleanReveal = spring({ frame: f2B - 245, fps, config: SPRINGS.editorial });
  const listReveal = spring({ frame: f2B - 395, fps, config: SPRINGS.editorial });

  // 2C timing (1025..1343)
  const f2C = frame - 1025;
  const isRewritten = f2C >= 168;
  const rewriteIn = spring({ frame: f2C - 168, fps, config: SPRINGS.editorial });

  // 2D timing (1343..1566)
  const f2D = frame - 1343;
  const activeToneIdx =
    f2D < 65 ? 0 : f2D < 115 ? 1 : f2D < 165 ? 2 : 3;

  return (
    <StudioStage
      eyebrow={`02  WHAT IT DOES  ·  ${
        beat === "2A"
          ? "CORE SHORTCUTS"
          : beat === "2B"
            ? "REAL-TIME CLEANUP"
            : beat === "2C"
              ? "COMMAND MODE"
              : beat === "2D"
                ? "CONTEXT-AWARE TONE"
                : "CUSTOM DICTIONARY"
      }`}
      chapterIndex={2}
    >
      {/* BEAT 2A: Push-to-Talk, Hands-Free, Escape Cancel */}
      {beat === "2A" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 52,
            alignItems: "center",
          }}
        >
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
              <BlurText text="Three gestures. Zero friction." startFrame={4} />
            </div>

            {/* Mode progress rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                {
                  key: "hold",
                  tag: "HOLD",
                  shortcut: "Ctrl + Win",
                  desc: "Talk while held. Release to type into active cursor.",
                },
                {
                  key: "tap",
                  tag: "TAP ONCE",
                  shortcut: "Ctrl + Win",
                  desc: "Hands-free recording for longer notes. Tap again to finish.",
                },
                {
                  key: "esc",
                  tag: "CANCEL",
                  shortcut: "Esc",
                  desc: "Abort anytime without pasting a single word.",
                },
              ].map((row) => {
                const active = mode2A === row.key;
                return (
                  <div
                    key={row.key}
                    style={{
                      padding: "18px 22px",
                      borderRadius: 12,
                      backgroundColor: active ? "#1A1A1E" : "#111114",
                      border: `1px solid ${active ? COLORS.mynaGoldBorder : COLORS.hairline}`,
                      opacity: active ? 1 : 0.42,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          fontWeight: 600,
                          letterSpacing: "0.14em",
                          color: active ? COLORS.mynaGold : COLORS.cashmere,
                        }}
                      >
                        {row.tag}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          color: COLORS.platinum,
                        }}
                      >
                        {row.shortcut}
                      </span>
                    </div>
                    <div style={{ fontSize: 18, color: COLORS.platinum, lineHeight: 1.4 }}>
                      {row.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Hardware Keys + Morphing VoicePill */}
          <SpotlightCard padding={42} borderRadius={18}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 44,
                minHeight: 420,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                {mode2A !== "esc" ? (
                  <>
                    <Keycap
                      label="Ctrl"
                      pressed={mode2A === "hold" ? frame >= 58 && frame < 195 : frame >= 252 && frame < 268}
                    />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 28, color: COLORS.cashmere }}>
                      +
                    </span>
                    <Keycap
                      label="Win"
                      pressed={mode2A === "hold" ? frame >= 58 && frame < 195 : frame >= 252 && frame < 268}
                    />
                  </>
                ) : (
                  <Keycap
                    label="Esc"
                    pressed={frame >= 398 && frame < 430}
                    accentColor={COLORS.alertCoral}
                  />
                )}
              </div>

              <VoicePill
                state={
                  mode2A === "hold"
                    ? frame < 58
                      ? "idle"
                      : frame < 195
                        ? "listening"
                        : frame < 218
                          ? "writing"
                          : "done"
                    : mode2A === "tap"
                      ? "handsfree"
                      : "idle"
                }
                timerText={`0:${String(handsFreeSecs).padStart(2, "0")}`}
                label={
                  mode2A === "hold"
                    ? frame >= 218
                      ? "Typed"
                      : "Listening"
                    : mode2A === "tap"
                      ? "Hands-free"
                      : "Cancelled"
                }
                scale={1.22}
              />

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  color: COLORS.cashmere,
                  letterSpacing: "0.06em",
                }}
              >
                {mode2A === "hold"
                  ? "PUSH-TO-TALK  ·  RELEASE TO PASTE"
                  : mode2A === "tap"
                    ? "HANDS-FREE LOCKED  ·  TAP AGAIN TO FINISH"
                    : "CANCELLED CLEANLY  ·  CLIPBOARD UNTOUCHED"}
              </div>
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* BEAT 2B: Hero Visual — Raw Speech vs Live AI Cleanup */}
      {beat === "2B" && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 52,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              <BlurText text="Raw speech in. Clean text out." startFrame={469} />
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.14em",
                color: COLORS.mynaGold,
              }}
            >
              FILLER REMOVAL  ·  SELF-CORRECTION  ·  LISTS
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
              alignItems: "stretch",
            }}
          >
            {/* Left Pane: Messy Spoken Input with Crimson Strikethroughs */}
            <SpotlightCard padding={32} borderRadius={16}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 20,
                  paddingBottom: 12,
                  borderBottom: `1px solid ${COLORS.hairline}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.cashmere,
                }}
              >
                <span>WHAT YOU SAID</span>
                <span style={{ color: COLORS.alertCoral }}>UNEDITED SPEECH</span>
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 25,
                  lineHeight: 1.65,
                  color: COLORS.platinum,
                }}
              >
                <span
                  style={{
                    color: strikeProgress > 40 ? COLORS.alertCoral : COLORS.platinum,
                    textDecoration: strikeProgress > 40 ? "line-through" : "none",
                    opacity: strikeProgress > 40 ? 0.55 : 1,
                  }}
                >
                  &quot;Um, so
                </span>{" "}
                let&apos;s move the demo to{" "}
                <span
                  style={{
                    color: strikeProgress > 65 ? COLORS.alertCoral : COLORS.platinum,
                    textDecoration: strikeProgress > 65 ? "line-through" : "none",
                    opacity: strikeProgress > 65 ? 0.55 : 1,
                  }}
                >
                  Tuesday — no wait,
                </span>{" "}
                <span style={{ color: COLORS.foilWhite, fontWeight: 600 }}>Wednesday</span>{" "}
                <span
                  style={{
                    color: strikeProgress > 80 ? COLORS.mynaGold : COLORS.cashmere,
                  }}
                >
                  [new line]
                </span>{" "}
                <span
                  style={{
                    color: strikeProgress > 85 ? COLORS.mynaGold : COLORS.cashmere,
                  }}
                >
                  [bullet point]
                </span>{" "}
                polish onboarding{" "}
                <span
                  style={{
                    color: strikeProgress > 90 ? COLORS.mynaGold : COLORS.cashmere,
                  }}
                >
                  [bullet point]
                </span>{" "}
                send release notes&quot;
              </div>
            </SpotlightCard>

            {/* Right Pane: Clean Formatted Output */}
            <SpotlightCard
              padding={32}
              borderRadius={16}
              borderColor={f2B >= 245 ? COLORS.mynaGoldBorder : COLORS.hairline}
              accentColor="rgba(217, 168, 52, 0.10)"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 20,
                  paddingBottom: 12,
                  borderBottom: `1px solid ${COLORS.hairline}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.cashmere,
                }}
              >
                <span>WHAT MYNA TYPES</span>
                <span style={{ color: COLORS.successSage }}>CLEANED & PUNCTUATED</span>
              </div>

              <div
                style={{
                  opacity: cleanReveal,
                  transform: `translateY(${interpolate(cleanReveal, [0, 1], [14, 0]).toFixed(2)}px)`,
                  fontFamily: FONTS.body,
                  fontSize: 28,
                  lineHeight: 1.55,
                  color: COLORS.foilWhite,
                }}
              >
                <div style={{ fontWeight: 600 }}>
                  Let&apos;s move the demo to{" "}
                  <span style={{ color: COLORS.mynaGold }}>Wednesday</span>.
                </div>

                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    opacity: listReveal,
                    transform: `translateY(${interpolate(listReveal, [0, 1], [12, 0]).toFixed(2)}px)`,
                    color: COLORS.platinum,
                    fontSize: 25,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ color: COLORS.mynaGold }}>—</span>
                    <span>Polish onboarding</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ color: COLORS.mynaGold }}>—</span>
                    <span>Send release notes</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      )}

      {/* BEAT 2C: Command Mode (Ctrl + Alt + Win, Slate Blue Accent) */}
      {beat === "2C" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.85fr 1.15fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.2em",
                color: COLORS.commandBlue,
              }}
            >
              SELECT TEXT  ·  SPEAK AN EDIT
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Command mode rewrites on the spot.
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Keycap label="Ctrl" pressed={f2C >= 45 && f2C < 165} accentColor={COLORS.commandBlue} size="md" />
              <span style={{ color: COLORS.cashmere, fontFamily: FONTS.mono }}>+</span>
              <Keycap label="Alt" pressed={f2C >= 45 && f2C < 165} accentColor={COLORS.commandBlue} size="md" />
              <span style={{ color: COLORS.cashmere, fontFamily: FONTS.mono }}>+</span>
              <Keycap label="Win" pressed={f2C >= 45 && f2C < 165} accentColor={COLORS.commandBlue} size="md" />
            </div>

            <div>
              <VoicePill
                state={f2C < 45 ? "idle" : f2C < 165 ? "command" : "done"}
                label={f2C < 165 ? "Command mode" : "Rewritten"}
                scale={1.1}
              />
            </div>
          </div>

          <SpotlightCard
            padding={34}
            borderRadius={16}
            borderColor="rgba(92, 164, 214, 0.45)"
            accentColor="rgba(92, 164, 214, 0.12)"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 22,
                paddingBottom: 14,
                borderBottom: `1px solid ${COLORS.hairline}`,
                fontFamily: FONTS.mono,
                fontSize: 14,
              }}
            >
              <span style={{ color: COLORS.cashmere }}>OUTLOOK DRAFT  ·  SELECTED TEXT</span>
              <span style={{ color: COLORS.commandBlue }}>
                &quot;Make this friendlier&quot;
              </span>
            </div>

            {!isRewritten ? (
              <div style={{ fontSize: 30, lineHeight: 1.55, color: COLORS.foilWhite }}>
                <span
                  style={{
                    backgroundColor: "rgba(92, 164, 214, 0.28)",
                    padding: "4px 8px",
                    borderRadius: 6,
                    borderBottom: `2px solid ${COLORS.commandBlue}`,
                  }}
                >
                  Understood. We can reschedule the meeting to next week.
                </span>
              </div>
            ) : (
              <div
                style={{
                  fontSize: 30,
                  lineHeight: 1.55,
                  color: COLORS.foilWhite,
                  opacity: rewriteIn,
                  transform: `translateY(${interpolate(rewriteIn, [0, 1], [10, 0]).toFixed(2)}px)`,
                }}
              >
                {/* Verbatim authentic text from home.png */}
                <TextType
                  text="Hey! Totally get it. Let's push it to next week, no stress at all."
                  startFrame={1195}
                  charsPerFrame={1.35}
                  cursorColor={COLORS.commandBlue}
                />
              </div>
            )}

            <div
              style={{
                marginTop: 28,
                paddingTop: 18,
                borderTop: `1px solid ${COLORS.hairline}`,
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: COLORS.platinum,
              }}
            >
              {['"Make this friendlier"', '"Translate to Spanish"', '"Reply: yes, Thursday works"'].map(
                (prompt) => (
                  <span
                    key={prompt}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      backgroundColor: "#19191E",
                      border: `1px solid ${COLORS.hairline}`,
                    }}
                  >
                    {prompt}
                  </span>
                ),
              )}
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* BEAT 2D: Context-Aware Tone Matrix */}
      {beat === "2D" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <AnimatedList
            items={TONE_MODES.map((m) => ({
              id: m.id,
              title: m.title,
              subtitle: m.subtitle,
              badge: m.badge,
            }))}
            activeIndex={activeToneIdx}
            startFrame={1345}
            staggerFrames={5}
            accentColor={COLORS.mynaGold}
          />

          <SpotlightCard padding={36} borderRadius={16} borderColor={COLORS.mynaGoldBorder}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: "0.18em",
                color: COLORS.mynaGold,
                marginBottom: 14,
              }}
            >
              ACTIVE REGISTER  ·  {TONE_MODES[activeToneIdx].badge}
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 34,
                fontWeight: 500,
                lineHeight: 1.48,
                color: COLORS.foilWhite,
                minHeight: 180,
              }}
            >
              &quot;{TONE_MODES[activeToneIdx].sample}&quot;
            </div>
            <div
              style={{
                marginTop: 22,
                paddingTop: 14,
                borderTop: `1px solid ${COLORS.hairline}`,
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: COLORS.cashmere,
              }}
            >
              DETECTED WINDOW: {TONE_MODES[activeToneIdx].title.toUpperCase()}
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* BEAT 2E: Personal Dictionary (DecryptedText + StatusMark) */}
      {beat === "2E" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.85fr 1.15fr",
            gap: 52,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.2em",
                color: COLORS.mynaGold,
              }}
            >
              ADD ONCE  ·  SPELLED RIGHT FOREVER
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Brand names &amp; dev jargon, locked in.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {DICT_TERMS.map((item, i) => {
              const start = 1582 + i * 24;
              return (
                <SpotlightCard key={item.word} padding="20px 26px" borderRadius={14}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <DecryptedText
                        text={item.word}
                        startFrame={start}
                        framesPerChar={2}
                        seed={`dict-${item.word}`}
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 30,
                          fontWeight: 600,
                          color: COLORS.foilWhite,
                        }}
                      />
                      <div style={{ fontSize: 15, color: COLORS.cashmere, marginTop: 4 }}>
                        {item.category}
                      </div>
                    </div>
                    <StatusMark
                      startFrame={start + item.word.length * 2 + 4}
                      durationFrames={16}
                      size={30}
                      color={COLORS.successSage}
                    />
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      )}
    </StudioStage>
  );
};
