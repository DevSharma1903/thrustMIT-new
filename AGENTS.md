# thrustMIT Website Redesign — Agent Instructions

## Source of Truth
- Follow `docs/website-redesign-srs.md` (Version 1.0) strictly.
- Store all project, subsystem, team, sponsor, and media records in `src/data/` (Section 12). Never hardcode duplicate facts across components.

## Hard Content & Security Guardrails
- **Never invent engineering specs, awards, or project names.** Current-season project and rover details not yet approved (`OI-01`, `OI-02`) must use the deliberate "Project details in preparation" state.
- **Varuna** is a previous-season project and must only appear in the archive, never as the current project (`FR-06`).
- **Blog security (`OI-11`):** Remove/disable all client-side admin UI, password gates, and secrets in `Blog.jsx` while keeping public Supabase reads intact.
- **Join & Contact (`FR-13`–`FR-15`):** Never fake a successful form submission. Keep `/api/send-email` working without exposing credentials.

## Visual Design & Motion Language ("Editorial Aerospace")

### 1. Color System (Extracted from Existing Brand + High-Contrast Space Surfaces)
- Inspect the existing thrustMIT logo/CSS first to preserve its exact primary brand accent hue. Existing CSS uses Tailwind blue-600 / `#2563EB`; retain that as `--accent-primary` unless direct logo/style inspection establishes the exact brand value differs.
- Pair the accent with these strict surface and ink tokens:
  - `--bg-void`: `#07080B` (primary deep-space canvas — never pure `#000000` flat void)
  - `--bg-surface`: `#0E1117` (elevated editorial panels and archive rows)
  - `--bg-surface-hover`: `#151A23` (interactive hover states)
  - `--border-hairline`: `rgba(255, 255, 255, 0.10)` (1px precision engineering rules)
  - `--border-active`: `rgba(255, 255, 255, 0.28)` (active focus/hover borders)
  - `--ink-primary`: `#F3F5F8` (crisp off-white primary text)
  - `--ink-secondary`: `#9AA3B2` (editorial body copy, at least 4.5:1 contrast)
  - `--ink-muted`: `#636C7E` (telemetry labels, timestamps, pending status tags)
  - `--accent-primary`: `#2563EB` (existing thrustMIT blue accent; used sparingly for active telemetry markers, primary CTAs, and orbital callouts)
- **Anti-slop visual rules:** no glassmorphism or `backdrop-filter: blur()`, no rainbow/purple-cyan gradients, no floating starfield particle noise, and no generic SaaS card grids.
- Use 1px architectural grid lines, crosshair registration marks (`+`), and numbered section indices such as `01 / MISSION`, `02 / CURRENT VEHICLE`, and `03 / PAYLOAD`, inspired by mission-control flight manuals and aerospace telemetry sheets.

### 2. Typography & Editorial Hierarchy
- **Display font:** geometric technical grotesque such as Space Grotesk, Syne, or Archivo; use tight tracking near `-0.03em` and strong scale contrast between hero titles and body copy.
- **Body font:** clean humanist/grotesque such as Inter or Plus Jakarta Sans, at `16px–18px`, with `1.6` line-height and a maximum measure of `65ch`.
- **Telemetry/mono font:** JetBrains Mono or IBM Plex Mono with tabular numerals for altitudes, Mach numbers, dates, subsystem codes, and status labels such as `STATUS: IN PREPARATION`.
- Confirm organizational/commercial usage rights for all newly introduced fonts before release (NFR-09).

### 3. High-Craft 2D & Scroll Animations (Without Scroll-Hijacking)
- **Engine:** use Lenis for smooth inertia scrolling, paired with CSS/Framer Motion or lightweight `IntersectionObserver` plus `requestAnimationFrame` scrubbers. Preserve native scroll input and satisfy FR-18: never lock the viewport or hijack scrolling.
- **Signature 2D motion moments:**
  1. **Masked line/character stagger reveals:** hero headlines and section headers unmask upward from `clip-path: inset(0 0 100% 0)` to `inset(0 0 0 0)`, using an aerospace cubic-bezier near `[0.16, 1, 0.3, 1]`.
  2. **SVG telemetry and hairline draw-on:** section dividers, orbital trajectory arcs, and subsystem schematic callout lines draw via `stroke-dashoffset` as they enter the viewport.
  3. **Magnetic/precision tactile controls:** primary CTAs and project archive rows use crisp hairline border shifts, coordinate readouts (`X/Y` or index counters), and subtle image/render scale transitions (`1.04` to `1.00`). Keep controls usable by keyboard and touch.
  4. **Archive hover preview:** hovering a past-project row crossfades its approved high-resolution render/blueprint in an adjacent editorial preview frame, pinned only within the archive section and without layout shift. Provide an equivalent focus/tap interaction; disable hover-only behavior on touch devices.
- Honor `prefers-reduced-motion`; essential content must not depend on animation. Keep off-screen animation work paused and avoid continuous decorative motion.

### 4. Signature 3D Visual Direction (Three.js / R3F)
- **Lighting and materials:** use a dramatic three-point aerospace studio rig (cool rim light `#9EC5FF`, warm key light `#FFE6CC`, and a subtle metallic/carbon-fiber PBR material response) to carve silhouettes against `#07080B`, rather than flat ambient lighting.
- **Scroll-linked 3D choreography:**
  - As the user scrolls from Hero into the Current Vehicle/Rover section, smoothly interpolate camera angle, slow axial rotation, and subtle exploded/callout framing with damped, delta-based `lerp`. Keep native scroll untouched and stop rendering when the scene is off-screen.
  - Pair 3D angles with synchronized 2D HTML/SVG callout pins, using `drei` `<Html>` or projected screen coordinates. Callouts must stay readable and accessible without dragging; provide text equivalents and keyboard access.
- **Fallback parity:** export static `.webp` poster renders from the exact same camera angle and lighting rig as the live scene so the transition to WebGL is seamless. Preserve a `.png` fallback where needed. Follow the single-context, model-size, triangle, texture, lazy-loading, and first-view budgets below.

## 3D, Motion & Performance Budgets
- Use standard Three.js (`@react-three/fiber` or vanilla Three) lazy-loaded via `React.lazy`. Do not use `hydra-lite`.
- Single active WebGL context across the entire app; pause rendering when off-screen; always provide a static `.webp` poster fallback and honor `prefers-reduced-motion` (`FR-19`, `FR-20`).
- Optimize all `.glb` models with `gltf-transform`: `<= 8 MB` file size, `<= 150,000` desktop tris (`<= 75,000` mobile), max `2048x2048` textures.
- Keep first-view transfer `<= 2.5 MB` (no eager video/3D downloads on initial load).

## Verification Workflow
- After UI or routing changes, verify with `playwright-cli` across `320px` mobile and `1280x720` desktop viewports, checking direct route loads, custom `/404` handling (`FR-24`), and keyboard navigation.
