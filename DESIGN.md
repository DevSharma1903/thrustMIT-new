# Editorial Aerospace — Design System

## Concept card

- **Idea:** Present thrustMIT like a flight-readiness register: each page is a clear record of people, work, and status.
- **Metaphor:** Mission-control flight manuals and engineering drawing sheets.
- **Signature:** Archive rows select a static poster in a neighboring frame; the same selection works by hover, keyboard focus, and tap.
- **Emotion:** Calm precision with a few deliberate moments of scale.
- **Motion verb:** Reveal, trace, and settle.
- **Screenshot:** The current project status beside a sparse orbital poster and aligned telemetry labels.
- **Anchor:** The team's work is engineering and rocketry; the current project and payload details remain pending approval.

## Visual system

- Surfaces: `#07080B`, `#0E1117`, and `#151A23`; ink: `#F3F5F8`, `#9AA3B2`, and `#636C7E`; hairlines: white at 10% and 28%; accent: existing thrustMIT blue `#2563EB`.
- Display: locally hosted Space Grotesk Variable; body: Inter Variable; telemetry: IBM Plex Mono. These fonts are distributed under the SIL Open Font License. The exact `--ink-muted` token is retained for the visual system; small text uses the contrast-safe `--ink-muted-readable` alias to meet NFR-05.
- Use a 12-column wide-screen grid, a 4-column mobile grid, 1px rules, registration marks, and numbered section labels. Corners stay square; borders and spacing carry hierarchy.
- Headline scale is fluid from 3.25rem to 8.5rem. Reading text stays 16–18px with 1.55 line-height and a 65ch measure.

## Motion and content

- Lenis smooths wheel input on motion-enabled pointer devices while preserving native touch scroll, browser anchors, keyboard scrolling, and `prefers-reduced-motion`.
- GSAP's ticker drives Lenis and reveal/draw-on timelines. No section pins, scroll locks, or continuously animated decoration.
- Project records, poster references, navigation, copy, and route metadata come from `src/data/`. Existing public team and archive records remain unchanged; unverified technical claims stay out of rendered content.
- The current project and Rover use a generated static status poster until approved media is supplied. No model or 3D renderer is loaded in this step.
- Static route shells carry crawler-readable metadata. `www.thrustmit.in` is taken from the SRS baseline.

## Layout map

```text
HOME  [identity + statement] [static status plate]
      [team purpose, ruled statement]
      [current project / rover status, split plate]
      [subsystems, compact index]
      [archive list] [selected static poster]
      [people strip] [media contact sheet]
      [supporters, compact marks] [contact]

INNER [shared masthead]
      [numbered page title + intro]
      [page-specific editorial index or archive]
      [shared footer / core route links]
```
