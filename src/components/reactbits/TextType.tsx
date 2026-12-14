// Refactored from @react-bits/TextType-TS-CSS for deterministic Remotion frame rendering.
// Upstream GSAP + setTimeout + Math.random replaced with pure frame math.
import React from "react";
import { useCurrentFrame } from "remotion";

export interface TextTypeProps {
  text: string;
  startFrame?: number;
  charsPerFrame?: number;
  showCursor?: boolean;
  cursorColor?: string;
  cursorChar?: string;
  hideCursorWhenDone?: boolean;
  style?: React.CSSProperties;
}

export const TextType: React.FC<TextTypeProps> = ({
  text,
  startFrame = 0,
  charsPerFrame = 0.85,
  showCursor = true,
  cursorColor = "#D9A834",
  cursorChar = "|",
  hideCursorWhenDone = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const visibleCount = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  const done = visibleCount >= text.length;
  const cursorVisible = showCursor && (!hideCursorWhenDone || !done) && Math.floor(frame / 14) % 2 === 0;

  return (
    <span style={style}>
      {text.slice(0, visibleCount)}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            marginLeft: 2,
            color: cursorColor,
            opacity: cursorVisible ? 1 : 0,
            fontWeight: 500,
          }}
        >
          {cursorChar}
        </span>
      )}
    </span>
  );
};
