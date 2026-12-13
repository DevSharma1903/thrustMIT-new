---
version: 1
slug: "home"
primary_target: "home"
related_targets: []
---

# Website redesign brief

Scope: replace the existing website visual system across the home page and established routes while preserving current behavior and the SRS content/security constraints.

Mode: Experience. Audience: visitors exploring the team's projects and history first. Their job is to understand the team's project lineage, then reach people, media, recruitment, or contact pages. The home page should lead with that history and keep the current project visible in a factual pending state.

Proof: verified content from `src/data/`, public routes, the existing public blog read, and the working email endpoint. Current-season project name/specifications and rover name/capabilities remain unapproved. Varuna remains in the previous-season archive. No gallery caption or unapproved render is treated as verified.

Constraints: do not alter `src/data/` or `api/send-email.js`; retain truthful Join status, public Supabase reads, working direct routes, native scrolling, mobile usability, and low-power fallbacks. The visual world is pinned by the client. Use the requested 000→100 loader, shared shell, modal contact form, image-based liquid reveal, editorial home sequence, and Onest design system. Do not put interface blocks or text over 3D; this direction uses no hero 3D scene.

Open decisions: client review of visual implementation; approval of project, rover, historical metrics, media captions, sponsor terms, and usage rights remains with the relevant owners.

## Direction contract

### THESIS
Let the archive lead: visitors see that thrustMIT's work spans generations, while the current season is clearly marked as being prepared. Avoid generic project-card grids.

### OWN-WORLD
Use the client's pinned white and warm-gray architectural canvas, obsidian rounded panels, Onest, and restrained burnt-orange emphasis. Editorial photography, large pill controls, and simple hairline rules carry the visual identity.

### STORY
The visitor understands who thrustMIT is, explores verified project history, sees the current project and rover pending states, and can continue to people, media, join, or contact.

### FIRST VIEWPORT
At 1280×720, place the shared wordmark/navigation above a full-width image-led hero. Keep the image visible without a text panel over a 3D scene; place concise team identification and primary archive action beside or below the liquid-reveal image focal area. On mobile, stack the image and copy without horizontal overflow.

### FORM
Pinned whole by the client: “high-contrast light architectural canvas (`#ffffff` / `#f1f0ee`) punctuated by deep obsidian rounded monoliths (`#0a0a0a`) and a warm ignition burnt-orange accent (`#b15f2c` / `#cf8047`).” Code-first, selected by the client for this session. Seed: none (pinned).

### FINISH
unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
