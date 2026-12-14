# Design System: Myna Tutorial Film (Obsidian Editorial)

> Synthesized using the `taste-design` skill from `brand-identity.jpeg` (tactile obsidian cardstock & directional studio light), `brand-identity2.jpg` (Luxury Elegant monochrome palette), and the motion grammar of `reference2.mp4`, `reference3.mp4`, and `reference4.mp4`.

---

## 1. Visual Theme & Atmosphere

- **Mood:** Tactile stealth-luxury editorial minimalism — like a dark studio desk lit by a single soft top-right key light over matte black cardstock and brushed aluminum hardware. Calm, authoritative, engineered, zero hype.
- **Density:** `4 / 10` — Gallery-Airy to Balanced. One clear visual subject per beat; generous dark negative space so viewers absorb every shortcut, comparison, and UI state in under 1.5 seconds.
- **Variance:** `7 / 10` — Confident asymmetric splits, diagonal light falloff, left-aligned typographic anchors, and staggered editorial reveals. Never generic centered 3-card rows.
- **Motion:** `7 / 10` — Weighted, deliberate studio choreography (`reference2/3/4` timing precision stripped of cartoonish bounce). Every motion lands on a spoken word; zero idle screens longer than 1.5 seconds.

---

## 2. Color Palette & Roles

Grounded directly in `brand-identity2.jpg` (`Midnight`, `Obsidian`, `Cashmere`, `Platinum`) and `brand-identity.jpeg` (matte charcoal vs. specular silver highlight), honoring `taste-design` rules (no pure `#000000`, maximum 1 restrained accent under 80% saturation, zero neon/purple AI gradients):

- **Midnight Slate** (`#09090B`) — Primary video canvas and matte backdrop (replaces pure `#000000` to preserve shadow tonal depth and prevent harsh banding).
- **Obsidian Surface** (`#161618` → `#262626`) — Elevated UI cards, browser window chrome, terminal containers, and keycap surfaces (`#262626` directly from `brand-identity2.jpg`).
- **Studio Key Light** (`radial-gradient` from `rgba(200, 200, 200, 0.10)` at top-right fading to `transparent`) — Directional soft studio rim illumination modeled on `brand-identity.jpeg`.
- **Whisper Hairline** (`rgba(200, 200, 200, 0.14)`) — Crisp `1px` structural borders, dividers, and specular top-edge bevel highlights on cards.
- **Cashmere Graphite** (`#818181`) — Secondary body copy, timestamps, source URL footnotes, inactive pill states, and metadata (`#818181` directly from `brand-identity2.jpg`).
- **Platinum Silver** (`#C8C8C8`) — Secondary headings, icons, connector lines, keycap borders, and subtle highlight strokes (`#C8C8C8` directly from `brand-identity2.jpg`).
- **Foil White** (`#F2F2F0`) — Primary display headlines, active keycaps, primary metrics, and high-contrast foreground typography.
- **Myna Gold (Single Accent)** (`#D9A834`, ~68% saturation) — The **sole** chromatic accent, borrowed directly from Myna's real yellow banner/listening pill (`banner.png`, `pills.png`) and desaturated below 80% to harmonize with Obsidian monochrome. Used **only** for: active listening waveforms, primary highlight sweeps on proof receipts, `$0` focal emphasis, and active step markers.
- **Semantic Status Tokens (Strictly scoped to Myna's real UI states in `pills.png` & live code diffs):**
  - **Command Slate Blue** (`#5CA4D6`) — Only when showing Myna's real blue Command Mode pill.
  - **Success Sage** (`#3BB273`) — Only when showing Myna's real green Done checkmark or verified privacy shield check.
  - **Alert Coral** (`#D65A5A`) — Only when striking through `$15/mo` or showing Myna's red "Needs Groq key" alert state.

---

## 3. Typography Rules

- **Display / Headlines:** `Geist` (Weights 600–700) or `Outfit` (Weights 500–700) — Track-tight (`-0.03em`) on large statements, wide uppercase tracking (`0.18em`, inspired by `INVITATION` / `H E Y M A L E` in `brand-identity.jpeg`) on micro-eyebrow labels (`01  THE HOOK`, `PRIVACY ARCHITECTURE`, `STEP 03`).
- **Body / Supporting Copy:** `Geist` (Weight 400–500) — Relaxed line-height (`1.45`), maximum `52–60ch` measure on screen so viewers read effortlessly on phones and desktop.
- **Monospace / Technical Proof:** `JetBrains Mono` (Weights 400–600) — Mandatory for keyboard shortcuts (`Ctrl + Win`, `Ctrl + Alt + Win`, `Esc`), CLI commands (`Install Myna.cmd`, `git clone`), URLs (`github.com/swole/myna`), tabular numbers (`tabular-nums`), and bottom-left primary source receipts.
- **Banned Fonts:** `Inter`, `Roboto`, `Arial`, `Times New Roman`, `Georgia`, `Garamond`, and all decorative/script fonts.

---

## 4. Component Stylings

- **Editorial Proof Cards (Browser / GitHub / App Frames):**
  - Fill: `#141416` with `1px solid rgba(200, 200, 200, 0.14)` hairline border and `16px` corner radius.
  - Lighting: Crisp `1px` inset top specular rim (`rgba(242, 242, 240, 0.12)`) + subtle dark drop shadow (`0 24px 60px rgba(1, 1, 1, 0.65)`). Never colored neon glows.
  - Screenshots (`banner.png`, `home.png`, `pills.png`, `1797264915199.jpg`) sit cleanly inside framed obsidian presentation shells with subtle zoom/pan and crisp gold marker highlights—never raw unframed rectangles floating on empty space.
- **Keyboard Keycaps (`Ctrl`, `Win`, `Alt`, `Esc`):**
  - Matte Obsidian (`#1F1F23`) top face, `1px` Platinum hairline rim, `3px` solid dark bottom bezel (`#0C0C0E`) that physically compresses (`translateY(2px)`) when "pressed" on cue.
- **Data & Metric Callouts:**
  - Strict `JetBrains Mono` with `font-variant-numeric: tabular-nums`. Use border-top `1px` hairline dividers and asymmetric 2-column layouts instead of boxed 3-card grids.
- **Connector Lines & Annotations:**
  - `1.5px` Platinum (`#C8C8C8`) or Myna Gold (`#D9A834`) SVG paths drawn via deterministic `strokeDashoffset`, terminating in clean `4px` solid nodes.
- **Captions (SRT Burn-In / Optional On-Screen Subtitles):**
  - Clean bottom safe-zone pill or bare Foil White (`#F2F2F0`) with subtle dark luminance scrim underneath (`linear-gradient` — NEVER `backdrop-filter` for Android render safety), `Geist` 500, 42px at 1080p, max 2 lines.

---

## 5. Layout Principles (1920x1080 Broadcast Frame)

- **Safe Margins:** `110px` left/right, `80px` top, `110px` bottom (leaving uncluttered lower-third space for YouTube scrubber & captions).
- **One Hero Per Beat:** Every scene has a single focal anchor (either an asymmetric 40/60 split screen, a framed primary-source screenshot with active zoom, or a bold left-aligned typographic anchor + compact visual demonstration).
- **Zero Overlapping Clutter:** Text never overlaps screenshots or keycaps. Every visual element earns its own dedicated spatial zone.
- **No 3-Column Equal Card Grids:** Represent multi-point sections (e.g., Why Use It, Shortcuts, Setup Steps) via 2-column asymmetric splits, staggered vertical timelines, or progressive focused spotlights where only the active item is illuminated while prior items step down to 35% opacity.

---

## 6. Motion & Interaction Philosophy (Remotion-Native)

- **Deterministic Clock Only:** 100% of motion is driven by `useCurrentFrame()` and `useVideoConfig()`. Zero CSS `transition`, zero CSS `@keyframes`, zero `requestAnimationFrame`, zero `setTimeout`/`setInterval`, zero `Math.random()`.
- **Weighted Luxury Spring Defaults:**
  - Primary card / panel entrances: `spring({ frame, fps, config: { damping: 24, stiffness: 110, mass: 1 } })` — poised arrival with virtually zero bounce.
  - Keycap press / highlight sweep / stamp land: `spring({ frame, fps, config: { damping: 18, stiffness: 180, mass: 0.7 } })` — crisp tactile snap.
  - Camera pans / zooms on screenshots: `Easing.bezier(0.16, 1, 0.3, 1)` — smooth editorial deceleration.
- **Android-Safe Compositing Rules:** Animate exclusively via `opacity`, `translate`, `scale`, and `rotate` on simple DOM/SVG nodes. **Ban `backdrop-filter`, WebGL canvases, `mix-blend-mode`, `will-change`, and heavy SVG blur filters** so Android/Termux headless Chromium never triggers tile duplication or flicker.

---

## 7. Anti-Patterns (Strictly Banned)

- No emojis anywhere in UI, captions, or titles (even though the upstream README has a bird emoji—replace with the real Myna mascot crop from `banner.png` or clean vector geometry).
- No `Inter` font or generic serif fonts.
- No pure black `#000000` backgrounds and no purple/cyan "AI SaaS" neon gradients or outer glow shadows.
- No 3-column identical feature card grids.
- No fabricated numbers, fake latency charts, invented star counts, or fake testimonials. Every single number on screen must come verbatim from `github.com/swole/myna` or the provided screenshots (`$0`, `$15/mo`, `8 hrs/day`, `~150/day`, `~20 MB`, `1,992`, `158`, `6`, `5.7 h`).
- No `LABEL // 2026` cyber-slop headers and no cliché copy ("Elevate", "Seamless", "Unleash", "Next-Gen", "Game-Changer").
- No filler text ("Scroll to explore", bouncing arrows, decorative floating blobs).
- No unrefactored React Bits timers (`rAF`, GSAP wall clock, Framer `motion` duration timers) left in rendered components.
