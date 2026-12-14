// Deterministic Google Font loader using @remotion/google-fonts.
// Guarantees fonts are fully loaded before frame capture (zero FOUT/flicker on frames 0-5).
import { loadFont as loadGeist } from "@remotion/google-fonts/Geist";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const geist = loadGeist("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: geist.fontFamily,
  body: geist.fontFamily,
  mono: jetbrainsMono.fontFamily,
} as const;
