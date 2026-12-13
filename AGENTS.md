# thrustMIT Website Redesign — Agent Instructions

## Source of Truth
- Follow `docs/website-redesign-srs.md` (Version 1.0) strictly.
- Store all project, subsystem, team, sponsor, and media records in `src/data/` (Section 12). Never hardcode duplicate facts across components.

## Hard Content & Security Guardrails
- **Never invent engineering specs, awards, or project names.** Current-season project and rover details not yet approved (`OI-01`, `OI-02`) must use the deliberate "Project details in preparation" state.
- **Varuna** is a previous-season project and must only appear in the archive, never as the current project (`FR-06`).
- **Blog security (`OI-11`):** Remove/disable all client-side admin UI, password gates, and secrets in `Blog.jsx` while keeping public Supabase reads intact.
- **Join & Contact (`FR-13`–`FR-15`):** Never fake a successful form submission. Keep `/api/send-email` working without exposing credentials.

## Visual Design & Motion Language (Nocturnal Launchpad)


### 2. Motion and Page Rhythm
- Lenis may smooth wheel input on fine-pointer devices. Preserve native browser scroll, anchors, keyboard scrolling, and touch input. Never pin or lock the viewport.
- Use staggered masked headline reveals, gentle parallax, SVG trajectory draw-ons where meaningful, responsive archive image crossfades, and tactile control feedback. Keep essential content visible without animation and honor `prefers-reduced-motion`.
- Archive selection must work by pointer hover, keyboard focus, and tap. Disable hover-only behavior on touch devices.

### 3. 3D Visual Direction
- Use a lazy-loaded Three.js/R3F full-bleed stage with a warm ignition rim, cool silver fill, metal/carbon material response, a small number of slow dust motes, and pointer parallax. Keep the motion delta-based and subtle.
- Scroll may interpolate camera framing from a launch silhouette toward an orbital side view while native scrolling remains untouched.
- Until an approved current-season model arrives, label the visual as an abstract study and keep the project and Rover payload in their verified preparation states. Never imply the procedural model is the team's vehicle.
- Preserve a static `.webp` poster matching the scene direction, a fallback for WebGL-disabled/low-power/reduced-motion profiles, a single active WebGL context, and off-screen render pause.

## 3D, Motion & Performance Budgets
- Use standard Three.js (`@react-three/fiber` or vanilla Three) lazy-loaded via `React.lazy`. Do not use `hydra-lite`.
- Single active WebGL context across the entire app; pause rendering when off-screen; always provide a static `.webp` poster fallback and honor `prefers-reduced-motion` (`FR-19`, `FR-20`).
- Optimize all `.glb` models with `gltf-transform`: `<= 8 MB` file size, `<= 150,000` desktop tris (`<= 75,000` mobile), max `2048x2048` textures.
- Keep first-view transfer `<= 2.5 MB` (no eager video/3D downloads on initial load).

## Verification Workflow
- After UI or routing changes, verify with `playwright-cli` across `320px` mobile and `1280x720` desktop viewports, checking direct route loads, custom `/404` handling (`FR-24`), and keyboard navigation.
