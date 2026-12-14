// Refactored from @react-bits/DecryptedText-TS-CSS for deterministic Remotion frame rendering.
// Upstream Framer motion + setInterval + Math.random replaced with Remotion's deterministic random().
import React from "react";
import { random, useCurrentFrame } from "remotion";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*+";

export interface DecryptedTextProps {
  text: string;
  startFrame?: number;
  framesPerChar?: number;
  seed?: string;
  style?: React.CSSProperties;
  scrambleColor?: string;
}

export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  startFrame = 0,
  framesPerChar = 2,
  seed = "myna-decrypt",
  style,
  scrambleColor = "#818181",
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const lockedCount = Math.floor(elapsed / Math.max(1, framesPerChar));
  const scrambleTick = Math.floor(frame / 2);

  return (
    <span style={style}>
      {Array.from(text).map((ch, i) => {
        if (ch === " ") {
          return (
            <span key={i} style={{ whiteSpace: "pre" }}>
              {" "}
            </span>
          );
        }
        const isLocked = frame >= startFrame && i < lockedCount;
        if (isLocked) {
          return <span key={i}>{ch}</span>;
        }
        const r = random(`${seed}-${scrambleTick}-${i}`);
        const glyph = CHARSET[Math.floor(r * CHARSET.length)];
        return (
          <span key={i} style={{ color: scrambleColor }}>
            {glyph}
          </span>
        );
      })}
    </span>
  );
};
