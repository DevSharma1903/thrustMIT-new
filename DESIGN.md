# thrustMIT visual system

## Direction

A restrained launchpad: an obsidian canvas, warm ignition orange, large clear type, and real public media. The homepage introduces the team, moves through an abstract rocket study, then leads into verified archive names and public videos. The same navigation, type, spacing, and route headings continue across the rest of the site.

## Tokens

| Role | Value | Use |
| --- | --- | --- |
| Canvas | `#08090c` | Shared page background |
| Surface | `#101216` | Records, cards, footer |
| Raised surface | `#171a1f` | Controls and overlays |
| Ignition | `#cf8047` | Primary action and small signals |
| Text | `#f4f6fa` | Headings and primary copy |
| Secondary text | `rgba(244,246,250,.72)` | Explanatory copy |
| Rules | `rgba(255,255,255,.14)` | Section and row separators |

Onest carries headings, navigation, and body copy. JetBrains Mono is reserved for indexes, status labels, time, and small technical annotations. Desktop sections use a shared 88rem shell and `clamp(1.25rem, 5vw, 5.25rem)` gutters. Pill actions and fine rules repeat across routes.

## Page rhythm

- The homepage begins with the supplied silent video beside the team introduction. The static poster serves reduced motion, data saver, and low power devices.
- The abstract rocket study has a short native scroll passage. Its route cards appear in sequence and use one warm tint. It is not presented as the current-season vehicle.
- A compact archive index follows the study. Names come from `src/data/projects.js`; Varuna remains a previous-season record. The current project and rover remain in preparation.
- The homepage shows a small video selection; the gallery holds the full public collection. Media captions still await review.
- Shared navigation and footer, one heading scale, and matching orange controls connect the homepage to project, team, gallery, recruitment, and other routes.

## Motion and access

Scrolling stays native. The rocket canvas loads lazily, pauses off screen, and falls back to a poster where needed. Video is muted and decorative. Keyboard focus is visible; the full menu and archive links work without hover. Reduced motion disables nonessential animation.

## Review

Desktop and 320px mobile screenshots are in `docs/screenshots/`. The current-season identity, technical specifications, media context, sponsor terms, and usage rights still require owner approval before publication.
