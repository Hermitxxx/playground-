// Synchronized bottom-third caption layer driven by public/captions/script.srt via @remotion/captions.
// Uses a pure linear luminance scrim (ZERO backdrop-filter) for Android Chromium safety.
import React, { useEffect, useState } from "react";
import { parseSrt, type Caption } from "@remotion/captions";
import {
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../theme/tokens";
import { FONTS } from "../../theme/fonts";

export interface CaptionTrackProps {
  srtPath?: string;
  offsetFrames?: number;
}

export const CaptionTrack: React.FC<CaptionTrackProps> = ({
  srtPath = "captions/script.srt",
  offsetFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [captions, setCaptions] = useState<Caption[] | null>(null);
  const [handle] = useState(() => delayRender("Loading script.srt captions"));

  useEffect(() => {
    let cancelled = false;
    fetch(staticFile(srtPath))
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;
        const parsed = parseSrt({ input: text });
        setCaptions(parsed.captions);
        continueRender(handle);
      })
      .catch(() => {
        if (cancelled) return;
        setCaptions([]);
        continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [srtPath, handle]);

  if (!captions || captions.length === 0) {
    return null;
  }

  const currentMs = ((frame + offsetFrames) / fps) * 1000;
  const active = captions.find(
    (c) => currentMs >= c.startMs && currentMs <= c.endMs,
  );

  if (!active) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 150,
        pointerEvents: "none",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        paddingBottom: 28,
        backgroundImage:
          "linear-gradient(to top, rgba(9, 9, 11, 0.92) 0%, rgba(9, 9, 11, 0.55) 58%, rgba(9, 9, 11, 0) 100%)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          padding: "10px 26px",
          borderRadius: 10,
          backgroundColor: "rgba(18, 18, 22, 0.92)",
          border: `1px solid ${COLORS.hairline}`,
          fontFamily: FONTS.body,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.32,
          letterSpacing: "-0.01em",
          color: COLORS.foilWhite,
          textAlign: "center",
          whiteSpace: "pre-line",
        }}
      >
        {active.text.trim()}
      </div>
    </div>
  );
};
