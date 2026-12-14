// Phase 4 — How To Use It: Setup, Pill Guide & Dashboard (149.65s -> 219.00s | 2080 frames @ 30fps)
// Beat 4A (0-1145):    4-Step Windows 10/11 Setup (persistent vertical stepper + stage swap)
// Beat 4B (1145-1560): Real pills.png live tour synchronized to Yellow/Blue/Dots/Green/Red cues
// Beat 4C (1560-1851): Quick Heads-Up: Wispr Flow Ctrl+Win conflict + Settings rebind
// Beat 4D (1851-2080): Real home.png dashboard walkthrough (1,992 words, 158 wpm, 6 streak, 5.7 h)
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
import { Keycap } from "../components/ui/Keycap";
import {
  GlareHover,
  SpotlightCard,
  StatusMark,
  TextType,
  VoicePill,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

const SETUP_STEPS = [
  { num: "01", title: "Download or Clone", detail: "github.com/swole/myna" },
  { num: "02", title: "Run Install Myna.cmd", detail: "Auto-installs Python 3.13" },
  { num: "03", title: "Paste Free Groq Key", detail: "console.groq.com/keys" },
  { num: "04", title: "Hold Ctrl + Win", detail: "Say Hi and release" },
];

const PILL_CUES = [
  { id: "listening", label: "Yellow Bars", meaning: "Listening to your voice", color: COLORS.mynaGold, start: 1215, panY: -80 },
  { id: "command", label: "Blue Bars", meaning: "Command mode (rewrite selected text)", color: COLORS.commandBlue, start: 1290, panY: -220 },
  { id: "writing", label: "Three Dots", meaning: "Cleaning up & writing", color: COLORS.platinum, start: 1355, panY: -310 },
  { id: "done", label: "Green Check", meaning: "Text landed at your cursor", color: COLORS.successSage, start: 1418, panY: -390 },
  { id: "alert", label: "Red Alert", meaning: "Needs your Groq API key", color: COLORS.alertCoral, start: 1485, panY: -470 },
];

export const Phase4HowToUse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat =
    frame < 1145
      ? "4A"
      : frame < 1560
        ? "4B"
        : frame < 1851
          ? "4C"
          : "4D";

  // 4A active step index (0..3)
  const stepIdx =
    frame < 414 ? 0 : frame < 748 ? 1 : frame < 1041 ? 2 : 3;

  // 4B active pill cue index (0..4)
  let activePillIdx = 0;
  for (let i = 0; i < PILL_CUES.length; i++) {
    if (frame >= PILL_CUES[i].start) activePillIdx = i;
  }
  const pillsPanY = interpolate(
    frame,
    [1145, 1215, 1290, 1355, 1418, 1485, 1555],
    [0, -70, -210, -295, -370, -445, -455],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // 4C conflict animation
  const f4C = frame - 1560;
  const resolvedConflict = f4C >= 165;
  const resolveSpring = spring({ frame: f4C - 165, fps, config: SPRINGS.editorial });

  // 4D home.png pan
  const f4D = frame - 1851;
  const homeZoom = interpolate(f4D, [0, 95, 180], [1.02, 1.12, 1.06], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const homePanY = interpolate(f4D, [0, 95, 185], [0, -18, -110], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioStage
      eyebrow={`04  HOW TO USE IT  ·  ${
        beat === "4A"
          ? "WINDOWS 10 / 11 SETUP"
          : beat === "4B"
            ? "READING THE MYNA BAR"
            : beat === "4C"
              ? "QUICK TIP  ·  SHORTCUT CONFLICT"
              : "HOME DASHBOARD & STATS"
      }`}
      chapterIndex={4}
      footnote={
        beat === "4A" && stepIdx === 2
          ? "Free API Key: console.groq.com/keys (No credit card required)"
          : "github.com/swole/myna  ·  Windows 10 & 11"
      }
    >
      {/* BEAT 4A: 4-Step Setup with Persistent Left Progress Stepper */}
      {beat === "4A" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.78fr 1.22fr",
            gap: 44,
            alignItems: "center",
          }}
        >
          {/* Persistent Left Vertical Progress Stepper */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {SETUP_STEPS.map((s, idx) => {
              const isActive = idx === stepIdx;
              const isDone = idx < stepIdx;
              return (
                <div
                  key={s.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "18px 20px",
                    borderRadius: 12,
                    backgroundColor: isActive ? "#1B1B1F" : "#111114",
                    border: `1px solid ${
                      isActive
                        ? COLORS.mynaGoldBorder
                        : isDone
                          ? "rgba(59, 178, 115, 0.3)"
                          : COLORS.hairline
                    }`,
                    opacity: isActive ? 1 : isDone ? 0.72 : 0.4,
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: isActive
                        ? COLORS.mynaGoldSoft
                        : isDone
                          ? COLORS.successSageSoft
                          : "#19191D",
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: isActive
                        ? COLORS.mynaGold
                        : isDone
                          ? COLORS.successSage
                          : COLORS.cashmere,
                    }}
                  >
                    {s.num}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 600,
                        color: isActive ? COLORS.foilWhite : COLORS.platinum,
                      }}
                    >
                      {s.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 14,
                        color: COLORS.cashmere,
                        marginTop: 3,
                      }}
                    >
                      {s.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 60% Stage Swapping Per Step */}
          <div>
            {stepIdx === 0 && (
              <BrowserFrame
                title="github.com/swole/myna"
                url="STEP 01  ·  GET THE REPOSITORY"
                badge="ZIP OR GIT"
                bodyStyle={{ padding: 34, minHeight: 430, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "20px 24px",
                      borderRadius: 12,
                      backgroundColor: "#19191E",
                      border: `1px solid ${COLORS.hairlineStrong}`,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 600 }}>Option A — Download ZIP</div>
                      <div style={{ fontSize: 16, color: COLORS.cashmere, marginTop: 4 }}>
                        Click green Code button → Unzip into Documents\Myna
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "10px 18px",
                        borderRadius: 8,
                        backgroundColor: COLORS.successSage,
                        color: "#09090B",
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                    >
                      &lt;&gt; Code
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "22px 24px",
                      borderRadius: 12,
                      backgroundColor: "#0D0D10",
                      border: `1px solid ${COLORS.mynaGoldBorder}`,
                      fontFamily: FONTS.mono,
                      fontSize: 21,
                      color: COLORS.foilWhite,
                    }}
                  >
                    <div style={{ fontSize: 13, color: COLORS.cashmere, marginBottom: 10 }}>
                      OPTION B — TERMINAL
                    </div>
                    <span style={{ color: COLORS.mynaGold }}>$ </span>
                    <TextType
                      text="git clone https://github.com/swole/myna"
                      startFrame={115}
                      charsPerFrame={0.95}
                      cursorColor={COLORS.mynaGold}
                    />
                  </div>
                </div>

                <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.platinum }}>
                  Keep the unzipped folder somewhere permanent (e.g. Documents\Myna).
                </div>
              </BrowserFrame>
            )}

            {stepIdx === 1 && (
              <BrowserFrame
                title="Install Myna.cmd"
                url="STEP 02  ·  ONE-CLICK INSTALLER"
                badge="WINDOWS 10 / 11"
                bodyStyle={{ padding: 34, minHeight: 430, display: "flex", flexDirection: "column", gap: 18 }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.mynaGold,
                    marginBottom: 4,
                  }}
                >
                  &gt; Install Myna.cmd
                </div>
                {[
                  { label: "Creates private Python environment in %LOCALAPPDATA%\\Myna", at: 470 },
                  { label: "Installs Python 3.13 via winget automatically if needed", at: 545 },
                  { label: "Adds Myna shortcut to Start Menu & optional Startup", at: 635 },
                  { label: "Launches Myna floating bar ready for your key", at: 695 },
                ].map((task) => (
                  <div
                    key={task.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: "16px 20px",
                      borderRadius: 10,
                      backgroundColor: "#111114",
                      border: `1px solid ${COLORS.hairline}`,
                    }}
                  >
                    <span style={{ fontSize: 18, color: COLORS.foilWhite }}>{task.label}</span>
                    <StatusMark startFrame={task.at} durationFrames={16} size={26} color={COLORS.successSage} />
                  </div>
                ))}
              </BrowserFrame>
            )}

            {stepIdx === 2 && (
              <BrowserFrame
                title="console.groq.com/keys"
                url="STEP 03  ·  FREE GROQ API KEY"
                badge="NO CARD NEEDED"
                badgeColor={COLORS.successSage}
                bodyStyle={{ padding: 34, minHeight: 430, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "18px 22px",
                      borderRadius: 12,
                      backgroundColor: "#17171B",
                      border: `1px solid ${COLORS.hairline}`,
                    }}
                  >
                    <span style={{ fontFamily: FONTS.mono, fontSize: 20, color: COLORS.foilWhite }}>
                      console.groq.com/keys
                    </span>
                    <span
                      style={{
                        padding: "9px 16px",
                        borderRadius: 8,
                        backgroundColor: COLORS.mynaGold,
                        color: "#09090B",
                        fontFamily: FONTS.mono,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      + Create API Key
                    </span>
                  </div>

                  <div
                    style={{
                      padding: "20px 22px",
                      borderRadius: 12,
                      backgroundColor: "#0E0E11",
                      border: `1px solid ${COLORS.hairlineStrong}`,
                      fontFamily: FONTS.mono,
                      fontSize: 19,
                      color: COLORS.platinum,
                    }}
                  >
                    gsk_••••••••••••••••••••••••••••••••
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "18px 22px",
                      borderRadius: 12,
                      backgroundColor: "rgba(59, 178, 115, 0.12)",
                      border: `1px solid ${COLORS.successSage}`,
                    }}
                  >
                    <span style={{ fontSize: 20, fontWeight: 600, color: COLORS.foilWhite }}>
                      Back in Myna → Click &quot;Paste my key&quot;
                    </span>
                    <StatusMark startFrame={950} durationFrames={18} size={28} color={COLORS.successSage} />
                  </div>
                </div>

                <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.cashmere }}>
                  Stored securely inside Windows Credential Manager.
                </div>
              </BrowserFrame>
            )}

            {stepIdx === 3 && (
              <SpotlightCard padding={44} borderRadius={18} borderColor={COLORS.mynaGoldBorder}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 34,
                    minHeight: 360,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <Keycap label="Ctrl" pressed={frame >= 1055 && frame < 1106} />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 28, color: COLORS.cashmere }}>+</span>
                    <Keycap label="Win" pressed={frame >= 1055 && frame < 1106} />
                  </div>

                  <VoicePill
                    state={frame < 1106 ? "listening" : "done"}
                    label={frame < 1106 ? "Listening..." : "Typed"}
                    scale={1.2}
                  />

                  <div
                    style={{
                      padding: "16px 34px",
                      borderRadius: 12,
                      backgroundColor: "#0E0E11",
                      border: `1px solid ${COLORS.hairlineStrong}`,
                      fontFamily: FONTS.display,
                      fontSize: 42,
                      fontWeight: 700,
                      color: COLORS.foilWhite,
                    }}
                  >
                    <TextType text="Hi!" startFrame={1108} charsPerFrame={0.6} cursorColor={COLORS.mynaGold} />
                  </div>
                </div>
              </SpotlightCard>
            )}
          </div>
        </div>
      )}

      {/* BEAT 4B: Real pills.png Visual Tour */}
      {beat === "4B" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.88fr 1.12fr",
            gap: 44,
            alignItems: "center",
          }}
        >
          {/* Left: Synchronized State Legend */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PILL_CUES.map((cue, idx) => {
              const active = idx === activePillIdx;
              return (
                <div
                  key={cue.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "16px 20px",
                    borderRadius: 12,
                    backgroundColor: active ? "#1B1B20" : "#111114",
                    border: `1px solid ${active ? cue.color : COLORS.hairline}`,
                    opacity: active ? 1 : 0.42,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: cue.color,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: active ? COLORS.foilWhite : COLORS.platinum,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {cue.label}
                    </div>
                    <div style={{ fontSize: 17, color: COLORS.cashmere, marginTop: 2 }}>
                      {cue.meaning}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Real pills.png Screenshot Framed & Panning Smoothly */}
          <GlareHover startFrame={1160} durationFrames={38} borderRadius={16}>
            <BrowserFrame
              title="Myna Bar States"
              url="MYNA FLOATING BAR  ·  ALL 7 REAL STATES"
              badge={PILL_CUES[activePillIdx].label}
              badgeColor={PILL_CUES[activePillIdx].color}
              bodyStyle={{ height: 560, backgroundColor: "#F6F5F0" }}
            >
              <div
                style={{
                  width: "100%",
                  transform: `translateY(${pillsPanY.toFixed(1)}px)`,
                }}
              >
                <Img
                  src={staticFile("assets/pills.png")}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
            </BrowserFrame>
          </GlareHover>
        </div>
      )}

      {/* BEAT 4C: Quick Tip — Shortcut Conflict with Wispr Flow */}
      {beat === "4C" && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
            maxWidth: 1220,
            margin: "0 auto",
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            Running Wispr Flow already? Quit it first.
          </div>

          <SpotlightCard
            padding={34}
            borderRadius={16}
            borderColor={resolvedConflict ? COLORS.successSage : COLORS.mynaGoldBorder}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                gap: 28,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 12,
                  backgroundColor: "#101013",
                  border: `1px solid ${resolvedConflict ? COLORS.hairline : COLORS.alertCoral}`,
                  opacity: resolvedConflict ? 0.42 : 1,
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 600, color: COLORS.foilWhite }}>
                  Wispr Flow
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    color: resolvedConflict ? COLORS.cashmere : COLORS.alertCoral,
                    marginTop: 8,
                  }}
                >
                  {resolvedConflict ? "QUIT / CLOSED" : "LISTENING: Ctrl + Win"}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Keycap label="Ctrl" pressed={!resolvedConflict} accentColor={COLORS.mynaGold} size="md" />
                <span style={{ color: COLORS.cashmere, fontFamily: FONTS.mono }}>+</span>
                <Keycap label="Win" pressed={!resolvedConflict} accentColor={COLORS.mynaGold} size="md" />
              </div>

              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 12,
                  backgroundColor: "#141418",
                  border: `1px solid ${COLORS.mynaGoldBorder}`,
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 600, color: COLORS.foilWhite }}>Myna</div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    color: COLORS.mynaGold,
                    marginTop: 8,
                  }}
                >
                  ACTIVE: Ctrl + Win
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 26,
                paddingTop: 20,
                borderTop: `1px solid ${COLORS.hairline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: resolveSpring,
              }}
            >
              <span style={{ fontSize: 20, color: COLORS.platinum }}>
                Or customize every hotkey anytime in{" "}
                <span style={{ fontFamily: FONTS.mono, color: COLORS.foilWhite }}>
                  Settings &gt; Shortcuts
                </span>
              </span>
              <StatusMark startFrame={1735} durationFrames={16} size={28} color={COLORS.successSage} />
            </div>
          </SpotlightCard>
        </div>
      )}

      {/* BEAT 4D: Real home.png Dashboard Walkthrough */}
      {beat === "4D" && (
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "0.78fr 1.22fr",
            gap: 44,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 50,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              Your stats &amp; daily history, local.
            </div>

            {/* Verified verbatim metrics from home.png */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { val: "1,992", label: "Words this week" },
                { val: "158", label: "Words per min" },
                { val: "6 days", label: "Active streak" },
                { val: "5.7 h", label: "Saved vs typing" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    backgroundColor: COLORS.surface,
                    border: `1px solid ${COLORS.hairline}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 30,
                      fontWeight: 700,
                      color: COLORS.mynaGold,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {stat.val}
                  </div>
                  <div style={{ fontSize: 15, color: COLORS.cashmere, marginTop: 4 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <GlareHover startFrame={1865} durationFrames={38} borderRadius={16}>
            <BrowserFrame
              title="Myna Home Dashboard"
              url="MYNA  ·  HOME DASHBOARD"
              badge="ENCRYPTED LOCALLY"
              badgeColor={COLORS.successSage}
              bodyStyle={{ height: 575, backgroundColor: "#F9F8F4" }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  transform: `scale(${homeZoom.toFixed(3)}) translateY(${homePanY.toFixed(1)}px)`,
                  transformOrigin: "50% 28%",
                }}
              >
                <Img
                  src={staticFile("assets/home.png")}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
            </BrowserFrame>
          </GlareHover>
        </div>
      )}
    </StudioStage>
  );
};
