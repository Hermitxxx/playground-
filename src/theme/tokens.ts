// Obsidian Editorial Design System tokens (synthesized from brand-identity.jpeg & brand-identity2.jpg)
// Enforces DESIGN.md: zero pure #000000, restrained single Myna Gold accent (<80% sat), zero neon AI slop.

export const COLORS = {
  // Primary Canvas & Surfaces
  canvas: "#09090B",
  surface: "#141416",
  surfaceElevated: "#1C1C20",
  obsidian: "#262626",

  // Typography & Monochrome Ink
  foilWhite: "#F2F2F0",
  platinum: "#C8C8C8",
  cashmere: "#818181",
  mutedInk: "#5A5A60",

  // Structural Hairlines
  hairline: "rgba(200, 200, 200, 0.14)",
  hairlineStrong: "rgba(200, 200, 200, 0.26)",
  specularRim: "rgba(242, 242, 240, 0.12)",

  // Single Brand Accent (from banner.png & pills.png, calibrated for dark obsidian)
  mynaGold: "#D9A834",
  mynaGoldSoft: "rgba(217, 168, 52, 0.18)",
  mynaGoldBorder: "rgba(217, 168, 52, 0.45)",

  // Semantic Status Tokens (strictly scoped to real Myna states & diffs)
  commandBlue: "#5CA4D6",
  commandBlueSoft: "rgba(92, 164, 214, 0.16)",
  successSage: "#3BB273",
  successSageSoft: "rgba(59, 178, 115, 0.16)",
  alertCoral: "#D65A5A",
  alertCoralSoft: "rgba(214, 90, 90, 0.16)",
} as const;

export const LAYOUT = {
  width: 1920,
  height: 1080,
  safeX: 110,
  safeTop: 80,
  safeBottom: 120,
} as const;

export const SPRINGS = {
  editorial: { damping: 24, stiffness: 110, mass: 1 },
  tactile: { damping: 18, stiffness: 180, mass: 0.7 },
  gentle: { damping: 28, stiffness: 90, mass: 1.1 },
} as const;
