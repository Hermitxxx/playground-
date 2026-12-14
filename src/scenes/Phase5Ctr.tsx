// Phase 5 — Quick CTR (219.00s -> 227.70s | 261 frames @ 30fps)
// Minimalist Obsidian YouTube action pill + smooth vector cursor glide & tactile Subscribe click.
import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioStage } from "../components/ui/StudioStage";
import {
  GlareHover,
  SplitText,
  SpotlightCard,
  StatusMark,
} from "../components/reactbits";
import { COLORS, SPRINGS } from "../theme/tokens";
import { FONTS } from "../theme/fonts";

export const Phase5Ctr: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const CLICK_FRAME = 128; // matches global SFX click at 6698
  const isSubscribed = frame >= CLICK_FRAME;

  // Smooth vector cursor gliding onto Subscribe button
  const cursorX = interpolate(frame, [45, 118], [460, 148], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [45, 118], [150, 22], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickCompress = interpolate(
    frame,
    [CLICK_FRAME - 4, CLICK_FRAME, CLICK_FRAME + 7],
    [1, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cardIn = spring({ frame, fps, config: SPRINGS.editorial });

  return (
    <StudioStage eyebrow="05  FREE OPEN-SOURCE TOOLS EVERY WEEK" chapterIndex={5}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            textAlign: "center",
            maxWidth: 1080,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: COLORS.mynaGold,
              marginBottom: 16,
            }}
          >
            SAVED $15 / MONTH?
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            <SplitText
              text="More free, open-source dev tools every week."
              startFrame={6}
              staggerFrames={3}
              highlightWords={{ free: COLORS.mynaGold, "open-source": COLORS.mynaGold }}
            />
          </div>
        </div>

        {/* Minimalist Obsidian YouTube Action Bar */}
        <div style={{ position: "relative" }}>
          <GlareHover startFrame={30} durationFrames={38} borderRadius={999}>
            <SpotlightCard
              padding="16px 26px"
              borderRadius={999}
              borderColor={isSubscribed ? "rgba(59, 178, 115, 0.45)" : COLORS.hairlineStrong}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                {/* Like Pill */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 26px",
                    borderRadius: 999,
                    backgroundColor: "#1C1C20",
                    border: `1px solid ${COLORS.hairline}`,
                    fontFamily: FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: COLORS.foilWhite,
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 11V20H4V11H7ZM9 20H17.5C18.3 20 19 19.5 19.3 18.8L21.3 13.8C21.4 13.5 21.5 13.2 21.5 12.9V11C21.5 9.9 20.6 9 19.5 9H14.2L15 5.2L15 4.9C15 4.5 14.8 4.1 14.5 3.8L13.5 3L8.3 8.2C7.9 8.6 7.7 9.1 7.7 9.6V18.7C7.7 19.4 8.3 20 9 20Z"
                      stroke={COLORS.mynaGold}
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Like</span>
                </div>

                {/* Subscribe / Subscribed Button */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 34px",
                    borderRadius: 999,
                    backgroundColor: isSubscribed ? "#1A221E" : COLORS.foilWhite,
                    border: `1.5px solid ${isSubscribed ? COLORS.successSage : COLORS.foilWhite}`,
                    color: isSubscribed ? COLORS.foilWhite : "#09090B",
                    fontFamily: FONTS.body,
                    fontSize: 22,
                    fontWeight: 700,
                    transform: `scale(${clickCompress.toFixed(3)})`,
                  }}
                >
                  {isSubscribed && (
                    <StatusMark
                      startFrame={CLICK_FRAME}
                      durationFrames={14}
                      size={22}
                      color={COLORS.successSage}
                    />
                  )}
                  <span>{isSubscribed ? "Subscribed" : "Subscribe"}</span>
                </div>
              </div>
            </SpotlightCard>
          </GlareHover>

          {/* Clean Crisp Vector Cursor */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px)`,
              pointerEvents: "none",
              opacity: interpolate(frame, [35, 50, 210, 235], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <svg width="34" height="38" viewBox="0 0 28 32" fill="none">
              <path
                d="M3 2L25 14.5L15.2 17.5L11.5 27.5L3 2Z"
                fill="#F2F2F0"
                stroke="#09090B"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </StudioStage>
  );
};
