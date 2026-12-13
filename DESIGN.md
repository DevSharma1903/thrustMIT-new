---
name: thrustMIT Editorial Launchpad
description: Light architectural editorial design for a student rocketry team.
colors:
  primary: "#b15f2c"
  accent-warm: "#cf8047"
  accent-deep: "#97501f"
  canvas: "#ffffff"
  surface: "#f1f0ee"
  surface-raised: "#e3e2df"
  ink: "#0a0a0a"
  foreground: "#111111"
  muted: "#626262"
  line: "#e6e5e2"
typography:
  display:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 6.1vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
rounded:
  control: "0.875rem"
  card-sm: "1.25rem"
  card: "2rem"
  pill: "9999px"
spacing:
  shell: "88rem"
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  section: "clamp(5rem, 9vw, 9rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.25rem"
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.25rem"
  status-panel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card-sm}"
    padding: "0.9rem 1rem"
---

# Design System: thrustMIT Editorial Launchpad

## Overview

**Creative North Star: "The Editorial Launchpad"**

The site pairs the calm space of an architectural page with the character of a working student rocketry team. White and warm-gray fields make room for real team and launch photography; obsidian panels hold project status and archive actions. Burnt orange is a signal for primary actions and active details.

On the homepage, the visitor sees the team and a real source-media image in an uncluttered two-column composition. The image reveal is a light 2D canvas enhancement, not a representation of current-season hardware. The archive preview is explicitly labeled as illustrative. No interface panel is placed over a 3D vehicle scene.

**Key Characteristics:**
- Light, spacious editorial surfaces with Onest typography.
- Obsidian panels, pill controls, and sparse burnt-orange emphasis.
- Interactive details are secondary to truthful content and native page scrolling.

## Colors

The palette uses an architectural white ground, soft gray surfaces, dark ink, and a restrained warm accent.

### Primary
- **Ignition Orange** (#b15f2c): primary action, active marker, and small emphasis.
- **Warm Signal** (#cf8047): secondary accent on dark panels and the loader mark.
- **Deep Orange** (#97501f): darker text-link and hover tone.

### Neutral
- **White Canvas** (#ffffff): primary page ground and plain control surface.
- **Warm Surface** (#f1f0ee): editorial section fields, disclosure hover, and archive rows.
- **Raised Surface** (#e3e2df): image and control underlay.
- **Obsidian** (#0a0a0a): footer, current-season panel, menu overlay, and primary buttons.
- **Primary Ink** (#111111): headline and body foreground.
- **Muted Ink** (#626262): secondary copy with readable contrast.
- **Hairline** (#e6e5e2): dividers and fine control borders.

## Typography

**Display / Body / Label Fonts:** Onest with Arial and sans-serif fallbacks. The geometric grotesque is used consistently across the site; hierarchy comes from scale and weight, not a decorative display face.

### Hierarchy
- **Display** (600, clamp(3.25rem, 6.1vw, 6rem), 0.94 line-height, -0.04em tracking): homepage headline.
- **Headline** (500-600, 2.25rem-5.2rem, tight line-height): section and route titles.
- **Body** (400, 1rem, 1.6 line-height): public explanations and descriptions.
- **Label** (500-600, 0.66rem-0.9rem): route navigation, status, and metadata.

## Layout

The shared shell caps at 88rem with a responsive gutter (`clamp(1.25rem, 5vw, 5rem)`). Sections use generous vertical spacing (`clamp(5rem, 9vw, 9rem)`). Root type size follows the requested adaptive viewport grid; mobile content stacks into one column and keeps a minimum 320px layout width. The hero uses an asymmetric two-column layout on desktop and stacks the copy before the image on mobile.

## Elevation & Depth

The visual system uses tonal surfaces and photography rather than glass or heavy shadow. Image framing comes from cropping, radius, and a restrained legibility vignette. The archive image remains adjacent to its list and sticks only within that section. Modal backdrops dim the page without blur.

## Shapes

Pill controls use a 9999px radius. Cards use 2rem, smaller status panels use 1.25rem, and compact controls use 0.875rem. Fine borders use the hairline token. Avoid sharp boxy button shapes and avoid glass effects.

## Components

- **Primary pill button:** Obsidian fill, white label, white arrow inset where useful; a small spring lift and restrained warm inner edge on hover. Keyboard focus uses the visible orange outline; touch retains a full-size target.
- **Outline pill button:** White or transparent surface, thin ink border, orange border emphasis on hover; same focus treatment.
- **Status panel:** White surface with a dark brand tile, a concise factual status, progress dashes, and previous/next buttons. The current project and rover remain in preparation.
- **Navigation:** Wordmark, route links, live Manipal time, and menu control. The full-screen menu is a dark overlay with staggered links, keyboard focus containment, and Escape-to-close.
- **Project archive:** Full-width manifest rows drive an adjacent sticky preview. Poster artwork is labeled illustrative, not a vehicle render. Hover, focus, and selection update the same preview.
- **Subsystem disclosure:** Native `details` and `summary` rows expand from keyboard and pointer. The current division listing is marked under review; unverified detailed capability claims are not surfaced.
- **Inquiry dialog:** A labeled form posts only to the existing email endpoint; loading, accepted, and failed states are explicit, with a direct email fallback.
- **Image reveal:** A pointer-painted 2D canvas reveals a second source-media photograph. The image remains visible without pointer input and the effect does not allocate a WebGL context.

## Do's and Don'ts

### Do:
- **Do** use Onest and the established light, warm-gray, obsidian, and burnt-orange tokens.
- **Do** source project, subsystem, team, sponsor, and media records from `src/data/`.
- **Do** keep current-season project and rover details in their preparation states until approved.
- **Do** keep Varuna in the previous-season archive and label static placeholder art clearly.
- **Do** preserve keyboard access, visible focus, native scrolling, and the existing contact service.
- **Do** confirm organizational and commercial rights for Onest and any newly introduced media or visual assets before release.

### Don't:
- **Don't** invent specifications, awards, project identities, current team claims, or sponsor commitments.
- **Don't** present review-required media or static posters as verified vehicle renders.
- **Don't** add glass blur, generic dark sci-fi effects, blue SaaS buttons, or unverified historical metrics.
- **Don't** add a second WebGL context or place interface panels over a future approved 3D stage.
