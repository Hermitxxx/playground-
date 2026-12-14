# Execution Plan: `github.com/swole/myna` — 5-Minute YouTube Tech Tutorial (Remotion + React Bits)

> **Purpose:** Complete, zero-ambiguity execution blueprint for building and rendering a 4:59 US-market YouTube tutorial on **Myna** (`github.com/swole/myna`) using Remotion, refactored `@react-bits` MCP components, the Obsidian Stealth Luxury design system (`DESIGN.md`), and Android/Termux-safe deterministic rendering.

---

## 0. Pre-Generated Deliverables (Already in Project Root)

| File | Purpose | Status |
| :--- | :--- | :--- |
| `script.txt` | Clean, TTS-ready US-English voiceover script (712 words, spoken-friendly numbers/URLs, zero markdown/emojis) | **Ready** |
| `script.srt` | 79-cue SubRip subtitle & beat-timing master (`00:00:00,250` → `00:04:58,950`, ~156 WPM, max 2 lines / 42 chars) | **Ready** |
| `DESIGN.md` | Anti-slop design constitution generated via `taste-design` from `brand-identity.jpeg` + `brand-identity2.jpg` | **Ready** |
| `PLAN.md` | This execution plan for the build agent | **Ready** |

---

## 1. Installed Skills Map (Read Before Coding)

All required skills are already present in `.agents/skills/` (no extra skills need to be installed via `find-skills`):

| Skill | Path | When the Executor MUST Use It |
| :--- | :--- | :--- |
| `taste-design` | `.agents/skills/taste-design/SKILL.md` | Enforce `DESIGN.md` tokens, typography, asymmetric layout, and anti-slop bans on every scene |
| `remotion-best-practices` | `.agents/skills/remotion-best-practices/SKILL.md` | Overall project architecture and package installation (`npx remotion add ...`) |
| `remotion-markup` | `.agents/skills/remotion-markup/SKILL.md` | `useCurrentFrame()` leaf isolation, `interpolate()`, `Easing`, `<Img>`, `<Audio>`, Google Fonts, highlights, sequencing |
| `remotion-captions` | `.agents/skills/remotion-captions/SKILL.md` | Parsing `script.srt` (`@remotion/captions`) and rendering synchronized bottom-third captions |
| `remotion-render` | `.agents/skills/remotion-render/SKILL.md` | Stills inspection (`--frames=...`) and MP4 rendering commands |
| `video-shotcraft` | `.agents/skills/video-shotcraft/assets/audio/bgm/` | Optional Mixkit license-free BGM (free for commercial YouTube, no attribution required; verify `ATTRIBUTION.md`) |

---

## 2. Verified Facts & Source Assets Inventory

### 2.1 Assets to Copy into `public/`

Move/copy these existing root assets into `public/assets/` and load them **exclusively** via Remotion `<Img src={staticFile("assets/...")} />`:

| Source File | Destination | Real Content & Exact Role in Video |
| :--- | :--- | :--- |
| `banner.png` | `public/assets/banner.png` | Yellow Myna banner, mascot bird, `$0 forever` badge, `Ctrl + Win` tagline, pill preview → **Hook & Outro mascot/banner crop** |
| `1797264915199.jpg` | `public/assets/github-readme.jpg` | Real GitHub README browser mockup (`README` / `MIT license`, Wispr Flow `$15/mo` vs `$0` paragraph, Groq free tier link) → **Phase 1 Primary Source Receipt** |
| `pills.png` | `public/assets/pills.png` | All 7 real Myna bar states (`Hover`, `Listening` yellow, `Hands-free 0:14`, `Command mode` blue, `Writing...`, `Done` green check, `Needs you` red alert) → **Phase 4 Zoomed Pill Tour** |
| `home.png` | `public/assets/home.png` | Real Myna Home dashboard (`Good evening, Alex`, `1,992 words this week`, `158 wpm`, `6 day streak`, `5.7 h saved`, Slack/Chrome/Outlook daily history) → **Phase 4 Dashboard Spotlight** |
| `brand-identity.jpeg` | *(Reference only)* | Matte black cardstock + leather specular lighting + wide-tracked silver caps |
| `brand-identity2.jpg` | *(Reference only)* | Palette swatches: Midnight `#010101`, Obsidian `#262626`, Cashmere `#818181`, Platinum `#C8C8C8` |

### 2.2 Strict Fact Guardrails (Zero Fabricated Data)

Per `taste-design`, **NEVER invent metrics**. Only these verified facts from `github.com/swole/myna` may appear on screen:
- **Price:** `$0` forever / MIT License vs. Wispr Flow `$15/mo`
- **OS:** Windows 10 or Windows 11
- **Shortcuts:** Hold `Ctrl + Win` (push-to-talk), Tap `Ctrl + Win` (hands-free), `Esc` (cancel), Select text + `Ctrl + Alt + Win` (Command mode), `Alt + Shift + Z` (re-paste last dictation)
- **Groq Free Tier Limits:** Up to `8 hours/day` transcription (`Whisper large-v3 turbo`) + `~150 cleaned-up dictations/day` (`gpt-oss-120b` → `gpt-oss-20b` fallback), no credit card required; falls back to raw punctuated transcript if limit reached
- **Privacy:** Zero backend servers, zero accounts, zero analytics; API key in Windows Credential Manager; local history encrypted to Windows user account; Private mode saves nothing; floating bar hidden from screen shares/recordings by default
- **Footprint & Stack:** Python 3.12+ / PySide6 (`Install Myna.cmd` installs Python 3.13 via `winget` into `%LOCALAPPDATA%\Myna`), idles at `~20 MB` RAM
- **Real Screenshot Numbers (shown ONLY inside `home.png`):** `1,992 words this week`, `158 WPM`, `6 day streak`, `5.7 h saved`

---

## 3. React Bits MCP Manifest & Mandatory `useCurrentFrame()` Refactor Protocol

We audited 27 `@react-bits` components directly from the registry. **Every single one** uses browser wall-clock timers (`requestAnimationFrame`, GSAP timelines, Framer `motion` duration timers, `setInterval`/`setTimeout`, `IntersectionObserver`, CSS `transition`/`@keyframes`, or `Math.random()`).

### 3.1 Non-Negotiable Rule for the Executor

> **Install via `npx shadcn@latest add @react-bits/<Name>-TS-CSS`, inspect its source, and refactor its animation loop into a pure Remotion-driven component (`src/components/reactbits/`) where EVERY visual value is a pure function of `useCurrentFrame()` and `fps` — NEVER wall-clock time.**

### 3.2 Selected Components & Exact Refactor Specifications

| React Bits Component (Install Command) | Upstream Mechanism (Breaks Render!) | Exact Remotion Deterministic Refactor | Where Used |
| :--- | :--- | :--- | :--- |
| **`SplitText-TS-CSS`** | GSAP + `ScrollTrigger` + `rAF` | Remove GSAP/ScrollTrigger. Split string into words/chars; animate each `<span>` with `spring({ frame: frame - startFrame - i * stagger, fps, config: { damping: 24, stiffness: 120 } })` driving `translateY` + `opacity`. | Phase 0 Text Hook, Phase 1 Title, Phase 6 Outro |
| **`BlurText-TS-CSS`** | `motion` + `setTimeout` + `IntersectionObserver` | Remove `motion`. Drive `opacity` (`0 → 1`), `translateY` (`14px → 0px`), and light text blur (`<= 6px → 0px` clamped to `none` once settled!) via `interpolate(frame, ...)`. | Section headings (Phases 2, 3, 4) |
| **`TextType-TS-CSS`** | GSAP + `setTimeout` + `Math.random` | Pure frame math: `const chars = Math.floor(Math.max(0, frame - start) * charsPerFrame);` + deterministic cursor blink `Math.floor(frame / 15) % 2 === 0`. Support mid-sentence deletion phase for the live cleanup demo! | Phase 0 Cursor Demo, Phase 2 Live Cleanup, Phase 4 `git clone` |
| **`CountUp-TS-CSS`** | `motion` spring | Pure `interpolate(frame, [start, end], [from, to], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` formatted with `Intl.NumberFormat` + `tabular-nums`. | Phase 0 (`$15` → `$0`), Phase 3 (`8 hrs`, `150`, `20 MB`) |
| **`RotatingText-TS-CSS`** | `motion` + `setTimeout` | Deterministic index `const idx = Math.floor((frame - start) / stepFrames) % words.length;` with spring `translateY` + `opacity` swap inside `overflow: hidden`. | Phase 0 App Switcher (`Slack → Gmail → VS Code → ChatGPT`) |
| **`DecryptedText-TS-CSS`** | `motion` + `setInterval` + `Math.random` | Replace `Math.random()` with `random(\`${seed}-${frame}-${charIdx}\`)` from `remotion` so every frame is 100% deterministic across re-renders; lock letters progressively from left to right based on `frame`. | Phase 2 Custom Dictionary (`PySide6`, `Groq`, `Wispr`) & Privacy Encryption |
| **`GlareHover-TS-CSS`** | Pointer `rAF` + CSS `transition` | Remove pointer listeners & CSS transitions. Drive a diagonal `linear-gradient(115deg, transparent 35%, rgba(242,242,240,0.12) 50%, transparent 65%)` `translateX` sweep strictly from `interpolate(frame, ...)` — captures `brand-identity.jpeg`'s glossy leather sheen on matte cards! | Phase 1 GitHub Receipt Card, Phase 3 Proof Panels, Phase 5 CTR Button |
| **`SpotlightCard-TS-CSS`** | Pointer `rAF` + `Math.random` | Script a gentle deterministic studio light position `x = 75% + Math.sin(frame / 45) * 6%`, `y = 15% + Math.cos(frame / 55) * 4%` via inline `radial-gradient` background (no WebGL, no `backdrop-filter`). | All Obsidian cards across Phases 1–5 |
| **`AnimatedList-TS-CSS`** | `rAF` + CSS `transition` + **`backdrop-filter`** | **Strip `backdrop-filter` completely.** Drive each row's entrance with staggered `spring()` and active highlight bar position with `interpolate(frame, ...)`. | Phase 2 Per-App Tone Matrix, Phase 3 Privacy Checklist, Phase 4 Setup Steps |
| **`VoicePill-TS-CSS`** | `rAF` + `<canvas>` + CSS `transition` | Render the Myna pill as crisp SVG/DOM capsule (matching `pills.png`); animate the 8 equalizer bars with deterministic `height = minH + amp * Math.abs(Math.sin(frame * 0.28 + barIdx * 0.9))` (or real VO amplitude via `useAudioData()`). | Phase 0 Visual Hook, Phase 2 Dictation & Command Mode, Phase 4 Pill Tour |
| **`StatusMark-TS-CSS`** | `motion` + `@keyframes` | Pure SVG `<circle>` + `<path>` animated via `strokeDashoffset` driven by `interpolate(frame, ...)` (idle ring → writing dots → green check). | Phase 3 Privacy Shield (`BLOCKED / LOCAL`), Phase 4 Setup Completion |
| **`ShinyText-TS-CSS`** | `rAF` + `setTimeout` | Pure CSS `backgroundImage` linear sheen with `backgroundPosition` interpolated via `useCurrentFrame()` (`backgroundClip: 'text'`, `WebkitTextFillColor: 'transparent'`). | Phase 1 Brand Stinger, Phase 6 Outro Wordmark |

### 3.3 React Bits Components Explicitly BANNED on Android (And Their Safe Replacements)

Do **NOT** install or render these on Android/Termux because they use WebGL (`ogl`/`three`) or `backdrop-filter`, which trigger tile multiplication and flickering in headless Chromium on ARM64:
- **BAN `Grainient`, `LightRays`, `ElectricBorder`, `BorderGlow`** (WebGL/Three.js contexts) → **Replace with** pure CSS `radial-gradient` top-right studio key light (zero GPU context overhead, 100% deterministic).
- **BAN `Noise` (live `rAF` canvas)** → **Replace with** an optional pre-rendered static subtle grain PNG (`256x256` at `opacity: 0.035`, `pointerEvents: none`) or omit if any banding appears.
- **BAN `GradualBlur`** (`backdrop-filter: blur`) → **Replace with** solid linear opacity scrims (`linear-gradient(to top, #09090B 0%, rgba(9,9,11,0) 100%)`).
- **BAN `TiltedCard` with heavy 3D `preserve-3d`** → Use subtle flat 2D `scale` + `translateY` + directional `GlareHover` sheen (keeps compositor flat and tile-safe!).

---

## 4. Phase-by-Phase Storyboard & Triple-Hook Sync (`script.srt` Cues 1–79)

Every beat enforces the **3-channel complement rule**:
- **Say (Audio):** Conversational US tech narration (`script.txt`).
- **Write (Text Hook / Screen Copy):** Short, punchy 2–6 word anchor typography — **never** a duplicate paragraph of what's spoken.
- **Show (Visual):** One clear UI artifact, screenshot zoom, or micro-simulation per beat (drawing directly from `reference2`, `reference3`, `reference4` pacing).

### Phase 0 — Triple Hook (`00:00.25` – `00:15.73` | Cues 1–5 | Frames `0–472` @ 30fps)
| Beat | Cues | What You Say (Opening Hook) | What You Write (Text Hook) | What You Show (Visual Hook + React Bits) |
| :--- | :--- | :--- | :--- | :--- |
| **0A** | 1 | *"This tiny bird just replaced a $15/mo subscription."* | `CountUp`: `$15/mo` → crimson slash → **`$0`** (Myna Gold) | Left-aligned headline (`SplitText`) + Right side obsidian card holding cropped Myna bird & `$0 forever` seal from `banner.png` with `GlareHover` light sweep. |
| **0B** | 2–3 | *"Hold two keys, talk, and let go. Clean, punctuated text appears wherever your cursor is."* | Keycap badges: `[Ctrl]` + `[Win]` | Tactile obsidian keycaps physically depress → `VoicePill` expands with live Myna Gold waveform → `TextType` types clean punctuated copy into a minimalist dark text box. |
| **0C** | 4–5 | *"Slack. Gmail. VS Code. ChatGPT. Anything. And it costs zero dollars."* | `RotatingText`: `Slack` / `Gmail` / `VS Code` / `ChatGPT` | Rapid crisp app-header swaps (0.55s each, mechanical click SFX) ending on bold monochrome **`$0 FOREVER`** (`SplitText`) before crisp hard-cut to stinger. |

### Phase 1 — Brand Stinger & Main Topic Reveal (`00:16.58` – `00:38.75` | Cues 6–11 | Frames `497–1163`)
| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **1A** | 6–7 | *"It's called Myna. A free, open-source voice typing app for Windows, sitting on GitHub right now."* | Eyebrow: `OPEN SOURCE · MIT LICENSE` / Title: **`Myna`** (`ShinyText`) | 1.5s minimalist Obsidian stinger (`GlareHover` wipe) → Asymmetric split showing real `github-readme.jpg` (`1797264915199.jpg`) inside an obsidian browser frame, gently zooming into the `Myna` heading and `MIT license` tab. |
| **1B** | 8–10 | *"If you've tried Wispr Flow and liked it, but didn't love paying $15/mo..."* | `Wispr Flow $15/mo` (dimmed) vs `Myna $0` (illuminated) | Reference2-style real-time highlighter sweeps directly over the exact Wispr Flow & Groq free-tier sentences inside `github-readme.jpg`, paired with a sleek 2-column Obsidian comparison card (zero 3-card clutter). |
| **1C** | 11 | *"And the name? Mynas are the birds that copy human speech. Seemed fitting."* | Footnote: `github.com/swole/myna` | Subtle zoom onto the Myna mascot from `banner.png` beside a crisp silver audio waveform echo. |

### Phase 2 — What It Does (`00:39.60` – `01:52.62` | Cues 12–31 | Frames `1188–3379`)
| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **2A** | 12–17 | Push-to-talk (`Ctrl + Win`), hands-free tap, `Esc` cancel | Eyebrow: `01  WORKFLOW` / `HOLD` · `TAP` · `ESC` | Asymmetric 2-column stage: Left shows interactive keycap states (`Ctrl + Win` hold vs. single tap vs. `Esc`), Right shows `VoicePill` smoothly morphing between yellow listening bars, `0:14` hands-free timer, and clean dismiss. |
| **2B** | 18–22 | Real-time AI cleanup (ums, false starts, "no wait, Wednesday", lists/new line) | Eyebrow: `02  LIVE CLEANUP` / `RAW SPEECH → CLEAN TEXT` | **Hero visual beat (Reference3 diff style):** Split obsidian terminal/editor card. Top pane (`TextType`) streams raw messy speech (`"um let's move the demo to Tuesday—no wait, Wednesday, new line, bullet point polish onboarding"`), red strikethroughs slice filler words, and bottom pane resolves cleanly into crisp punctuated bullets! |
| **2C** | 23–25 | Command mode (`Ctrl + Alt + Win`: friendlier, translate, reply) | `COMMAND MODE` (`#5CA4D6` slate blue accent) | Text snippet highlights in selection blue → `[Ctrl]+[Alt]+[Win]` depress → `VoicePill` turns **Command Blue** → selected email line rewrites live (`"Hey! Totally get it. Let's push it to next week, no stress at all."` — real text from `home.png`!). |
| **2D** | 26–28 | Context-aware tone per app (Casual, As-spoken, Polished, Formal) | `CONTEXT-AWARE TONE` | `AnimatedList` (left) cycling 4 active app contexts (`Personal Chat → Casual`, `Slack → As-Spoken`, `Gmail / Outlook → Polished`, `Docs → Formal`), right preview card dynamically shifting tone styling per active row. |
| **2E** | 29–31 | Custom Dictionary for brands & jargon | `PERSONAL DICTIONARY` | `DecryptedText` resolving tricky technical spellings (`PySide6`, `Groq`, `Whisper`, `Kubernetes`) into clean locked dictionary chips with `StatusMark` checkmarks. |

### Phase 3 — Why Use It (`01:53.47` – `03:04.75` | Cues 32–50 | Frames `3404–5543`)
*(Avoids a generic 3-equal-card grid by dedicating one full asymmetric focus scene to each pillar!)*

| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **3A** | 32–38 | Pillar 1: Actually Free — Groq Free Tier (`8 hrs/day` Whisper large-v3 turbo, `~150/day` cleaned dictations, graceful fallback) | `01  ACTUALLY FREE` / `8 HRS / DAY` · `~150 / DAY` | Asymmetric split: Left displays bold tabular `CountUp` metrics separated by `1px` Platinum hairline dividers (zero heavy boxes); Right displays an architectural flow diagram (`Mic → Groq Whisper Turbo → gpt-oss-120b → Fallback: Raw Punctuated`) drawn with animated SVG connectors (Reference2/3 style). Bottom-left source: `console.groq.com/docs/rate-limits`. |
| **3B** | 39–46 | Pillar 2: Privacy — No servers/account/analytics, Windows Credential Manager, local encrypted history, Private mode, hidden from screen shares | `02  LOCAL-FIRST PRIVACY` / `0 SERVERS · 0 ACCOUNTS` | **Reference3 Shield Pattern:** Left shows a clean local-PC obsidian architecture node (`Windows Credential Manager` + `Encrypted Local History` via `DecryptedText`), Right shows a vertical `AnimatedList` Privacy Shield flipping 4 badges (`No Servers`, `No Account`, `No Analytics`, `Hidden on Screen Share`) to Sage Green `VERIFIED` via `StatusMark`. |
| **3C** | 47–50 | Pillar 3: Lightweight (`~20 MB` idle RAM) & MIT Open Source | `03  LIGHTWEIGHT & OPEN` / `~20 MB IDLE` · `MIT LICENSE` | Minimalist obsidian Task Manager row showing `Myna (Python / PySide6)` idling at `~20 MB` (`CountUp`) paired with clean folder-tree readout from README (`app.py`, `hotkeys.py`, `audio.py`, `stt.py`, `cleanup.py`, `command.py`). |

### Phase 4 — How To Use It: Setup, Pill Guide & Dashboard (`03:05.60` – `04:32.84` | Cues 51–73 | Frames `5568–8185`)
| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **4A** | 51–63 | 4-Step Setup on Windows 10/11: (1) Download ZIP / `git clone` (2) `Install Myna.cmd` (3) Free Groq API Key (4) `Ctrl + Win` | Persistent left vertical progress stepper (`01 → 02 → 03 → 04` in `JetBrains Mono`) | Right 60% stage swaps cleanly per step: **(1)** Obsidian terminal typing `git clone https://github.com/swole/myna` (`TextType`) + `Download ZIP` badge; **(2)** `Install Myna.cmd` progress card (`%LOCALAPPDATA%\Myna`, `Python 3.13`, `Start Menu`, `Startup`) ticking `StatusMark` checks; **(3)** `console.groq.com/keys` → `Create API Key` → `Paste my key` flow; **(4)** `[Ctrl] + [Win]` press → `"Hi!"` lands. |
| **4B** | 64–67 | Live tour of the Myna bar states (Yellow Listening, Blue Command, 3 Dots Writing, Green Check Done, Red Alert Key) | `READING THE MYNA BAR` | **Real Screenshot Tour (`pills.png`):** Frame `pills.png` inside an obsidian viewport with a smooth `Easing.bezier` vertical pan + crisp spotlight mask illuminating each pill row (`Listening`, `Command mode`, `Writing`, `Done`, `Needs you`) exactly on the spoken cue! |
| **4C** | 68–71 | Quick tip: Quit Wispr Flow first (shortcut conflict) + rebind in Settings | `QUICK TIP · SHORTCUT CONFLICT` | Clean amber-bordered warning card (`Wispr Flow` vs `Myna` both claiming `Ctrl + Win`) resolving to `Settings > Shortcuts`. |
| **4D** | 72–73 | Home dashboard walkthrough (history, WPM, streak, hours saved) | `DAILY STATS & HISTORY` | **Real Screenshot Tour (`home.png`):** Framed `home.png` smoothly panning across the 4 real stat cards (`1,992 words`, `158 wpm`, `6 day streak`, `5.7 h saved`) with crisp subtle gold focus underlines, then gliding down to the Slack/Chrome/Outlook transcript list. |

### Phase 5 — Quick CTR (`04:33.69` – `04:45.63` | Cues 74–76 | Frames `8211–8569`)
| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **5A** | 74–76 | *"If this just saved you $15/mo, hit like and subscribe..."* | `SAVED $15/MO?` | Minimalist obsidian YouTube action pill (`Like` + `Subscribe` with `GlareHover` rim light). Inspired by `reference3.mp4`'s finale, a crisp vector cursor glides smoothly onto `Subscribe`, clicks with a subtle tactile switch SFX, and transitions cleanly to `Subscribed` (Platinum/Sage state, zero confetti slop). |

### Phase 6 — Outro (`04:46.48` – `04:58.95` | Cues 77–79 | Frames `8594–8969`)
| Beat | Cues | What You Say | What You Write | What You Show |
| :--- | :--- | :--- | :--- | :--- |
| **6A** | 77–79 | *"Myna. Hold two keys, talk, let go. Free, open-source, and private. Link in description..."* | **`MYNA`** (`ShinyText`) / `HOLD · TALK · LET GO` / `github.com/swole/myna` | Clean dark studio composition modeled directly on `brand-identity.jpeg`: wide-tracked uppercase lockup, subtle top-right studio light gradient, cropped Myna mascot badge, and quiet fade to `#09090B` at `04:59.5`. |

---

## 5. Audio, Voiceover Re-Timing & Sound Design Architecture

### 5.1 TTS Voiceover Integration (Exact Timing Re-Sync)
1. User generates TTS audio from `script.txt` (ElevenLabs, Cartesia, Kokoro, Edge-TTS, etc.) and saves it to `public/audio/voiceover.mp3` (or `.wav`).
2. **Optional Precision Re-Alignment:** Once the real TTS audio exists, run Whisper / `@remotion/captions` (or update `src/data/timeline.ts` phase timestamps) so every visual hit matches the *actual* voiceover cadence to the exact frame, and export the updated `script.srt`.
3. Use `calculateMetadata()` in `src/Composition.tsx` to read the audio duration dynamically so the composition never clips or leaves dead silence.

### 5.2 Restrained Tactile Sound Design
Match the luxury editorial tone — **zero meme SFX, zero loud arcade bleeps**:
- **Voiceover (`voiceover.mp3`):** `volume={1.0}` (normalized to `-14 LUFS` if ffmpeg is used).
- **Subtle Background Music:** Copy one clean minimal track from `.agents/skills/video-shotcraft/assets/audio/bgm/` (Mixkit Stock Music Free License) to `public/audio/bgm.mp3`, set `volume={0.07}` (`~ -23dB`), loop smoothly, fade out over final 45 frames.
- **Tactile Micro-SFX (placed cleanly on beat hits via `<Sequence from={...}><Audio ... /></Sequence>`):**
  - Soft mechanical keycap press / UI click (`volume={0.22}`) on `Ctrl + Win` presses, step advances, and Subscribe click.
  - Soft subtle paper/air whoosh (`volume={0.18}`) on major phase transitions only (Phases 0→1, 1→2, 2→3, 3→4, 4→5).
  - Clean soft chime/tick (`volume={0.20}`) on `$0` reveal and `StatusMark` checkmarks.
  - Store all SFX locally inside `public/audio/sfx/` (NEVER fetch remote `https://remotion.media/...` URLs during render on Android — network stalls cause dropped/flickering frames!).

---

## 6. CRITICAL — Android / Termux Anti-Flicker & Anti-Tile-Duplication Architecture

### 6.1 Root Cause of Your Previous Android Render Bug ("Flickers & Scene Multiplied All Over the Screen")

We audited your current Android environment (`M2003J15SC` / Android 12 / ARM64 / **3.7 GB total RAM, ~1.5 GB free**) and diagnosed why Remotion renders on Android/Termux/PRoot duplicate tiles and flicker:

1. **Chromium GPU/SwiftShader Tile Compositor Corruption:** Headless Chromium splits frames into 256×256 raster tiles. Under Android/Termux/PRoot without native desktop DRM/GPU drivers, `--gl=swiftshader` or default GPU compositing fails to clear or synchronize tile buffers between frames — causing old tiles to repeat/multiply across the viewport and flash frame-to-frame.
2. **Multi-Tab Concurrency Race & Memory Pressure:** Remotion defaults to rendering multiple frames in parallel (`concurrency = CPU cores / 2`, which on an 8-core phone tries to spawn **4 headless Chromium tabs** inside 1.5 GB free RAM!). That causes compositor memory thrashing, dropped frames, and duplicated tile artifacts.
3. **Expensive CSS/WebGL Triggers:** `backdrop-filter: blur()`, WebGL `<canvas>`, CSS `will-change: transform`, `mix-blend-mode`, nested `preserve-3d`, and un-awaited HTML `<img>` tags force Chromium to allocate extra GPU compositor layers that corrupt on Android SwiftShader.
4. **Wall-Clock Timers in Third-Party Components:** React Bits components using `rAF` / GSAP / Framer `motion` tick asynchronously against Chromium's screenshot capture, causing frame jitter and element flickering.

### 6.2 Mandatory Code-Level Rules (MUST Be Enforced in Every Component)

1. **Opaque Solid Backdrop on Every Scene:** Wrap every scene in `<AbsoluteFill style={{ backgroundColor: '#09090B' }}>` so Chromium always paints a full opaque framebuffer every frame (prevents ghosting/stale tiles).
2. **Zero Forbidden CSS/GPU Properties:**
   - NO `backdrop-filter` / `backdropFilter`
   - NO WebGL / `<canvas>` shaders (`ogl`, `three`)
   - NO `mix-blend-mode`
   - NO `will-change`
   - NO CSS `transition` or `@keyframes`
   - NO `requestAnimationFrame`, `setInterval`, `setTimeout`, `IntersectionObserver`, or `Math.random()`
   - NO `<HtmlInCanvas>` (forces extra offscreen WebGL/canvas compositing layer)
3. **Deterministic Media Loading Only:**
   - Use `<Img src={staticFile(...)} />` from `remotion` for all images (blocks frame capture until image is 100% decoded). NEVER use raw `<img>` or CSS `background-image: url(...)`.
   - Load fonts via `@remotion/google-fonts` (`loadFont()`) or local `.woff2` files in `public/fonts/` with `delayRender()` / `continueRender()` so text never flickers between fallback and real font on frame 0–5.
4. **Leaf-Level `useCurrentFrame()` & Memory Discipline:**
   - Keep `useCurrentFrame()` inside small animated leaf components so giant scene trees don't re-render unnecessarily.
   - Use `<Sequence premountFor={15}>` (0.5s) instead of huge premount windows so only 1 scene lives in RAM at a time.

### 6.3 Mandatory `remotion.config.ts` & Render Settings

Update `remotion.config.ts` with Android-safe defaults:

```ts
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("png"); // PNG avoids JPEG tile/chroma artifacts on software renderers
Config.setOverwriteOutput(true);
Config.setConcurrency(1); // CRITICAL on Android (3.7 GB RAM): prevents multi-tab tile race conditions
Config.setDefaultPremountInSeconds(0.5);
Config.setChromiumOpenGlRenderer("swangle"); // Fallback to "swiftshader" if swangle unsupported
```

### 6.4 Mandatory Render Execution & Anti-Flicker Verification Protocol

> **Environment Note (Verified):** In the current native Termux shell (`android arm64`), `ffmpeg`, `chromium`, and `proot-distro` are not currently installed. Choose **Path A (Recommended: Zero-Flicker Cloud Render via GitHub Actions)** or **Path B (Local Android/PRoot Safe Render)**.

#### Path A — Recommended: 100% Flicker-Free GitHub Actions Render (Free Linux Runner)
Because Android/Termux lacks native Linux Chromium/compositor binaries and only has ~1.5 GB free RAM, the cleanest way to render a 5-minute 1080p MP4 with **zero** tile glitches is adding `.github/workflows/render.yml`:
- Develop, inspect, and edit everything right here on Android.
- Push to a private GitHub repo → GitHub Actions (`ubuntu-latest`, 7 GB RAM, native Chromium + FFmpeg) runs `npx remotion render MynaTutorial out/myna-tutorial.mp4 --codec=h264 --pixel-format=yuv420p --crf=18` and uploads the pristine MP4 artifact in ~2–3 minutes!

#### Path B — Local On-Device Render (Termux / PRoot Linux / Desktop)
If rendering locally on Android/PRoot:
1. **Smoke-test 3 seconds first (NEVER blind-render 5 minutes!):**
   ```bash
   npx remotion render MynaTutorial out/smoke.mp4 \
     --frames=0-90 \
     --concurrency=1 \
     --gl=swangle \
     --image-format=png \
     --codec=h264 \
     --pixel-format=yuv420p
   ```
2. **If tiles STILL duplicate or flicker under `swangle`**, force pure CPU software rasterization (disables Chromium's buggy tile GPU compositor completely):
   ```bash
   npx remotion render MynaTutorial out/smoke.mp4 \
     --frames=0-90 \
     --concurrency=1 \
     --gl=swiftshader \
     --image-format=png \
     --codec=h264 \
     --pixel-format=yuv420p \
     --chromium-flags="--disable-gpu-compositing --disable-accelerated-2d-canvas --disable-gpu-rasterization --disable-dev-shm-usage"
   ```
   *(If passing via Node API / `remotion.config.ts`, set `chromiumOptions: { disableWebSecurity: false, gl: 'swiftshader' }` and test `--scale=0.6667` for 720p draft validation first.)*
3. **Probe Stills Before Full Render:** Render 1 still per phase (`--frames=60,650,1500,2600,3800,6200,7200,8400,8800`) and visually inspect every single PNG to confirm: zero overlapping text, zero clipped margins, zero duplicated tiles, crisp contrast.
4. **Chunked Full Render (Prevents OOM on 3.7 GB RAM):** Render in 60-second chunks (`0-1799`, `1800-3599`, `3600-5399`, `5400-7199`, `7200-8985`) with `--concurrency=1`, verify each chunk plays cleanly, then concatenate losslessly with FFmpeg (`ffmpeg -f concat -safe 0 -i chunks.txt -c copy out/myna-tutorial.mp4`).

---

## 7. Project Folder Architecture (Target Structure)

```text
playground/
├── script.txt                    # TTS-ready voiceover script (DONE)
├── script.srt                    # Master 79-cue SRT timeline (DONE)
├── DESIGN.md                     # Obsidian Editorial taste-design system (DONE)
├── PLAN.md                       # This executor blueprint (DONE)
├── remotion.config.ts            # Android-safe Remotion config (concurrency=1, png, swangle)
├── public/
│   ├── assets/
│   │   ├── banner.png
│   │   ├── github-readme.jpg
│   │   ├── pills.png
│   │   └── home.png
│   ├── audio/
│   │   ├── voiceover.mp3         # User-generated TTS from script.txt
│   │   ├── bgm.mp3               # Optional low-volume Mixkit BGM
│   │   └── sfx/                  # Local click, switch, whoosh, chime WAV/MP3s
│   └── captions/
│       └── script.srt            # Copied from root for Remotion staticFile() loading
└── src/
    ├── index.ts
    ├── Root.tsx                  # Registers MynaTutorial (1920x1080 @ 30fps) + per-phase preview comps
    ├── Composition.tsx           # Master timeline assembling Phases 0–6 + Audio + Captions
    ├── theme/
    │   ├── tokens.ts             # Exact hex, font, spacing, spring configs from DESIGN.md
    │   └── fonts.ts              # Geist + JetBrains Mono deterministic font loader
    ├── data/
    │   └── timeline.ts           # Single source of truth for phase frame ranges & SRT cue sync
    ├── components/
    │   ├── reactbits/            # Refactored, 100% useCurrentFrame()-driven React Bits components
    │   │   ├── SplitText.tsx
    │   │   ├── BlurText.tsx
    │   │   ├── TextType.tsx
    │   │   ├── CountUp.tsx
    │   │   ├── RotatingText.tsx
    │   │   ├── DecryptedText.tsx
    │   │   ├── GlareHover.tsx
    │   │   ├── SpotlightCard.tsx
    │   │   ├── AnimatedList.tsx
    │   │   ├── VoicePill.tsx
    │   │   ├── StatusMark.tsx
    │   │   └── ShinyText.tsx
    │   ├── ui/                   # Reusable obsidian editorial primitives
    │   │   ├── StudioStage.tsx   # Opaque #09090B backdrop + top-right CSS key light + safe grid
    │   │   ├── Keycap.tsx        # Tactile obsidian Ctrl/Win/Alt/Esc keycap with frame press
    │   │   ├── BrowserFrame.tsx  # Obsidian proof frame + animated marker highlights + source bar
    │   │   ├── SvgConnector.tsx  # Frame-driven strokeDashoffset connector wire
    │   │   └── CaptionTrack.tsx  # SRT-driven bottom-third captions (no backdrop-filter)
    └── scenes/
        ├── Phase0Hook.tsx
        ├── Phase1Reveal.tsx
        ├── Phase2WhatItDoes.tsx
        ├── Phase3WhyUseIt.tsx
        ├── Phase4HowToUse.tsx
        ├── Phase5Ctr.tsx
        └── Phase6Outro.tsx
```

---

## 8. Step-by-Step Executor Runbook & Definition of Done

Execute strictly in this order:

1. **Step 1 — Dependencies & Assets Setup**
   - Run `npm install` (note: current `node_modules` is not installed yet).
   - Install needed Remotion packages via `npx remotion add @remotion/media @remotion/captions @remotion/google-fonts`.
   - Copy `banner.png`, `home.png`, `pills.png`, `1797264915199.jpg` into `public/assets/`, copy `script.srt` into `public/captions/script.srt`, and copy/stage local audio assets into `public/audio/`.
   - Update `remotion.config.ts` with the Android-safe config from Section 6.3.

2. **Step 2 — Install & Refactor React Bits Components**
   - Install the 12 selected `@react-bits/*-TS-CSS` components via `npx shadcn@latest add ...`.
   - Refactor **every single one** into `src/components/reactbits/` removing all `requestAnimationFrame`, GSAP, `motion`, `setInterval`, `setTimeout`, `IntersectionObserver`, `Math.random`, CSS `transition`/`@keyframes`, and `backdrop-filter`.
   - Run a grep verification check before proceeding:
     ```bash
     grep -rnE "requestAnimationFrame|setInterval|setTimeout|IntersectionObserver|backdropFilter|backdrop-filter|Math\.random|willChange|will-change|mixBlendMode|mix-blend-mode" src/
     ```
     **Gate:** Must return **0 matches**!

3. **Step 3 — Build Theme Tokens, Fonts & Shared UI Primitives**
   - Implement `src/theme/tokens.ts`, `src/theme/fonts.ts`, `src/data/timeline.ts`, and `src/components/ui/*` strictly matching `DESIGN.md`.

4. **Step 4 — Build Scenes (Phases 0–6) + Master Composition**
   - Build each phase in `src/scenes/Phase*.tsx` tightly synced to `src/data/timeline.ts` (derived from `script.srt`).
   - Register both the full `MynaTutorial` composition AND individual scene compositions (`Phase0Hook` … `Phase6Outro`) in `src/Root.tsx` so each scene can be tested and rendered independently.
   - Run `npm run lint` (`eslint src && tsc`) — **Gate: 0 TypeScript or lint errors.**

5. **Step 5 — Wire Voiceover & Re-Time (When User Supplies TTS Audio)**
   - Drop user's TTS file at `public/audio/voiceover.mp3`.
   - Verify phase start/end timings against actual audio; update `src/data/timeline.ts` and `script.srt` if TTS speed differs from 156 WPM.

6. **Step 6 — Visual Still Inspection & Anti-Flicker Smoke Render**
   - Render key stills across all 7 phases (`--frames=... --image-format=png --concurrency=1`) and inspect every still with `read_file` to verify zero overlap, zero slop, zero clipping, exact brand palette.
   - Render a 3-second MP4 smoke test (`--frames=0-90`) using the Android-safe flags in Section 6.4 (or trigger GitHub Actions `.github/workflows/render.yml`).
   - **Final Definition of Done:** Full 4:59 1080p30 MP4 plays smoothly from frame 0 to final fade with zero tile duplication, zero flicker, zero frozen React Bits animations, crisp typography, and frame-accurate VO/caption sync.
