# thrustMIT Website Redesign — Software Requirements Specification

**Document status:** Version 1.0 — Baseline for Client Sign-Off  
**Prepared:** 12 December 2026  
**Client:** thrustMIT, represented by the team member coordinating this project  
**Development team:** the requester and one designated thrustMIT teammate  
**Product:** Official thrustMIT website content and experience refresh

### Revision history

| Version | Date | Status | Summary |
|---|---|---|---|
| 0.1 | 12 December 2026 | Draft | Initial discovery baseline covering scope, content, design, requirements, risks, and open decisions. |
| 1.0 | 12 December 2026 | Baseline for Client Sign-Off | Added the 3D/media pipeline, custom 404 and sharing metadata, preview/release/rollback controls, mandatory Blog security remediation, analytics and asset-rights boundaries, reproducible performance profiles, and the project/payload launch fallback rule. |

## 1. Purpose

This document defines the baseline scope for refreshing the content and on-page experience of the thrustMIT website. It is intended to give a small client/developer team a shared, reviewable brief before design and implementation begin.

The requester and teammate are the two developers working on the project. thrustMIT is the client and owns the team story, technical facts, brand material, public member information, and final approval. The requester may also act as the client's day-to-day representative. A designated client approver must sign off factual copy, sponsorship information, and the final release. A developer may draft or propose content, but a draft is not an approved team claim until the client approves it.

This is an initial SRS, not a claim that all website facts have been independently verified. The public website and repository were reviewed to establish the current baseline; unresolved or conflicting claims are listed below for team review.

## 2. Product vision

Create a polished, editorial website that makes thrustMIT's student engineering team and its work easy to understand. The experience should feel like a restrained exploration of space: dark, spacious, precise, and calm, with a small number of memorable 3D moments and purposeful scroll animation.

The site should give the new current-season project a clear, prominent place even while its project name and technical information are being collected. The requester has confirmed that Varuna was last year's project, that there is a new project for the current season, and that this year's payload is a rover. The rover is part of the payload story; the site must not imply that the rover is the whole project. No other facts about the new project or rover are assumed in this draft.

The website should remain useful on ordinary and lower-powered computers. People must be able to understand the team's story and reach all important information when 3D, video, or motion is unavailable.

## 3. Scope

### 3.1 In scope

- Reshape and rewrite the main page content hierarchy and its visual storytelling.
- Feature the new current project as a first-class, updateable content slot with explicit pending states for facts that are not yet supplied.
- Present the rover as this season's payload after the client approves its description and visual assets.
- Refresh the team's story, subsystem summaries, project archive, team and alumni presentation, gallery, sponsor information, recruitment calls to action, and contact content as required by the approved content audit.
- Use the team's existing 3D models, where suitable, to create optimized and optional web scenes, still renders, or both.
- Add restrained scroll-linked transitions and interaction that do not take control away from the browser's normal scrolling.
- Preserve the site's existing public URL structure, shared header/footer, and working service connections during the initial content-focused phase, except where the client explicitly approves a change.
- Improve copy accuracy, alt text, captions, responsive behavior, accessibility, and asset loading as part of the content experience.

### 3.2 Out of scope for this phase unless separately approved

- Changing the thrustMIT name, logo, or core brand identity.
- Replacing the React/Vite application or rebuilding the hosting and data services.
- Building a new content-management system, blog platform, recruitment system, or database.
- Inventing or reverse-engineering engineering facts from a 3D model.
- Changing competition results, technical reports, sponsor commitments, prices, contact details, or team records without client approval.
- Creating new engineering models or claiming that decorative visuals are flight-ready hardware.
- Adding privacy-friendly analytics or CTA event tracking, including technical-report downloads, sponsor-package views, and other CTA clicks. No in-app analytics or CTA tracking is specified in the reviewed source, and this phase adds none; any hosting-level analytics remains untouched and requires client review before a future change.
- Procuring paid third-party licenses or commissioning new media. Any newly introduced asset still requires confirmed organizational/commercial use rights before release.
- Publishing or deploying the redesigned site without the client's release approval.

## 4. Sources reviewed and baseline

The baseline is the deployed [thrustMIT website](https://www.thrustmit.in/) and the local React source in this repository as of 12 December 2026. The live homepage and repository agree on the broad page structure and principal copy. The repository is a React 18/Vite single-page application with Tailwind CSS, AOS, Framer Motion, Lucide icons, a Vercel-style email API route, a Supabase-backed blog, and remote image/video assets. This specification does not require those libraries to be retained if the developers later propose a simpler equivalent, but the current service behavior and public URLs are compatibility constraints.

Current home page sequence:

1. Full-width video/image hero carousel with “Defying Gravity” and “Beyond Mach” messages.
2. Join Team and Rocket Wiki calls to action.
3. About/mission story and embedded media.
4. Subsystem descriptions.
5. Project cards, beginning with Varuna.
6. Sponsors and sponsorship packages.
7. Photo/video gallery.
8. Contact form, Rocket Wiki/Academy card, and footer.

The site also has Team, Alumni, Join, Blog, Gallery, project detail, and Rocket Wiki routes. Current route paths include /team, /alumni, /join, /blog, /gallery, /projects/{project-id}, and /rocket-wiki. The Rocket Wiki route currently presents a “Coming Soon” page.

Source files reviewed include [App.jsx](../src/App.jsx), [About.jsx](../src/components/About.jsx), [Projects.jsx](../src/components/Projects.jsx), [ProjectDetail.jsx](../src/components/ProjectDetail.jsx), [Subsystems.jsx](../src/components/Subsystems.jsx), [Team.jsx](../src/components/Team.jsx), [Alumni.jsx](../src/components/Alumni.jsx), [GalleryPage.jsx](../src/components/GalleryPage.jsx), [JoinTeam.jsx](../src/components/JoinTeam.jsx), [Contact.jsx](../src/components/Contact.jsx), [Blog.jsx](../src/components/Blog.jsx), [SponsorshipTiers.jsx](../src/components/SponsorshipTiers.jsx), and [api/send-email.js](../api/send-email.js).

## 5. Stakeholders and users

### 5.1 Project roles

| Role | Responsibility |
|---|---|
| Client: thrustMIT | Owns the website's public story, approves facts, imagery, privacy choices, sponsor terms, and release. |
| Client representative: requester | Collects team input, prioritizes requests, and coordinates decisions with the development pair. |
| Developers: requester and one teammate | Audit content, design and implement the refresh, optimize supplied assets, and present work for review. |
| Technical/content contributors | Current project lead, payload lead, subsystem heads, management, alumni coordinator, and sponsor liaison as applicable; they supply or verify their areas. |
| Faculty/team approver | Optional reviewer for public technical or institutional claims if the client chooses. |

### 5.2 Primary audiences

- Prospective members who want to understand the team and how to get involved.
- Competition judges, universities, and technical peers looking for evidence of the team's work.
- Sponsors and potential partners evaluating the team and its partnership offer.
- Current members and alumni looking for team history, people, and media.
- General visitors and press looking for a reliable introduction and contact details.

### 5.3 User goals

- Understand who thrustMIT is and what it builds within the first screen or two.
- Discover the current project and rover payload without mistaking unconfirmed details for fact.
- Explore past projects and their results, reports, and media.
- See the team's disciplines and people without needing to decode a dense technical page.
- Find accurate sponsor, recruitment, and contact information.

## 6. Proposed information architecture

The shared header, footer, and public route scheme remain in place in this phase. The home page should tell one coherent story and link to deeper pages rather than duplicate every detail.

### Home page

1. **Hero:** clear team identity, a concise value statement, one primary action, and one secondary action. Use a strong still or an optional 3D scene rather than requiring a video to load.
2. **Team introduction:** origin, purpose, and verified evidence of work.
3. **Current project feature:** a dedicated feature slot for the new project. Until approved content arrives, use a deliberate “project details in preparation” state; do not show Varuna as the current project. Present the rover as the current payload only with approved wording and imagery.
4. **Engineering disciplines:** concise, scannable subsystem summaries linked to team information where appropriate.
5. **Project archive:** Varuna and prior projects in a clear year/season sequence, with project detail pages and reports where approved.
6. **People and community:** a small team preview with a link to the full roster and alumni archive.
7. **Media and gallery:** selected, captioned real team images/video with a link to the full gallery.
8. **Sponsors:** approved sponsor logos and, if current, approved partnership packages.
9. **Join/contact calls to action:** accurate recruitment state and a working contact path.

### Existing supporting routes

- **Team:** leadership and current team grouped by client-approved disciplines.
- **Alumni:** archive by year, with only approved public profile fields.
- **Join:** accurate recruitment instructions and an application/contact path that reports submission truthfully.
- **Gallery:** curated imagery, useful filters if the content volume warrants them, and an accessible image viewer.
- **Project details:** consistent project template, verified facts, report link, gallery, and optional model or render.
- **Blog:** preserve public reading and existing article links. Changes to editorial administration are not part of the content refresh unless separately scoped.
- **Rocket Wiki/Academy:** avoid presenting unavailable learning content as live. Until the team chooses to publish it, state its status accurately and keep its call to action secondary.
- **Unknown routes / 404:** render a custom not-found page using the shared navigation and footer, with clear links to core pages. Known public routes must resolve directly at the hosting edge; unknown page routes must not silently render the home page as if the requested page existed.

## 7. Content requirements and fact handling

### 7.1 Confirmed for this draft

- The team is thrustMIT, a student rocketry team associated with Manipal Institute of Technology.
- The client's brief says there is a new project for the current season.
- Varuna is last year's project and belongs in the previous-season project archive.
- The current season's payload is a rover.
- The client has a collection of 3D models that may be available for the site.
- The exact current project name, season label, project summary, rover name, purpose, capabilities, specifications, images/models, and competition framing are pending.

### 7.2 Existing public-site facts to verify before reuse

The following are website claims, not independently verified engineering or competition records:

- The team started in early 2016 and participates in IREC/Spaceport America Cup.
- Vayuvega reached 29,432 ft at the 2025 IREC, placed fourth in 30K COTS, and earned second place in the SDL Payload Challenge. The project detail copy additionally states 22nd overall.
- AgniAstra reached 17,010 ft in the project listing. Its ranking is described differently across About and project-detail copy; confirm the exact award language before reuse.
- The current About page describes the team as India's top rocketry team and shows a 30,000 ft record, 50+ members, and 95% flight success. Verify, date, and define each figure or omit it.
- Project records exist for Vyom, Arya, Phoenix, Rayquaza, Altair, AgniAstra, Vayuvega, and Varuna. Their season labels, categories, metrics, payload descriptions, and technical report links must be checked against team-approved records before publication.
- Current subsystem copy describes Aerodynamics, Propulsion, Structures, Avionics, Payload, and Management. The team roster also includes Recovery and Ground Systems roles. Confirm the present organization and preferred group names.
- The public team and alumni pages display names, photos, roles, and some personal social/email links. Confirm each person's continued membership/role and explicit permission for each public field.
- Sponsorship package amounts, benefits, sponsor logos, contacts, and gallery captions may be time-sensitive or generic. Confirm them with the relevant team owner.

### 7.3 Content rules

- Store each project's core facts in one source of truth so the project card, detail page, and timeline cannot drift apart.
- Give each metric an owner/source and a unit; omit a metric when the client cannot verify it.
- Use “pending” only as an intentional status, not as filler such as repeated “TBA” fields.
- Never invent the current project's identity, season, technical specifications, competition results, or the rover's function.
- Separate editorial description from engineering specifications. Use client-approved language for public claims.
- Use accurate captions and image alternative text. Do not leave stock-like or generic captions that imply an event occurred if the image does not show it.
- Review sponsor amounts, logos, team member profiles, phone/email contacts, and report PDFs before publication.
- Keep copy concise and understandable to non-specialists; explain necessary technical terms in context.

## 8. Functional requirements

Priority meanings: **Must** is required for release; **Should** is a high-value target that can be deferred only by client agreement; **Could** is optional.

| ID | Priority | Requirement |
|---|---|---|
| FR-01 | Must | Existing public routes shall continue to load directly and shall support browser back/forward navigation. Existing article and technical-report links shall not be silently broken. |
| FR-02 | Must | The home page shall communicate thrustMIT's identity and purpose, with a visible route to the current project and a clear recruitment/contact action. |
| FR-03 | Must | The home page shall include a dedicated current-project slot separate from Varuna. It shall accept a project name, season, summary, status, approved hero asset, optional model, and expandable details without requiring a redesign when data arrives. |
| FR-04 | Must | The current-project slot shall allow unknown facts to remain unpublished. It shall not render placeholder specifications as if they were facts. |
| FR-05 | Must | The current payload may be described as a rover, based on the client's brief. Further description, model labels, imagery, and specifications require client approval. The page shall not imply the rover is the entire project. |
| FR-06 | Must | Varuna shall be represented as a previous-season project. It shall not be labelled “current” in the redesigned experience. Its year, specifications, awards, and report content require the same verification as other archive entries. |
| FR-07 | Must | Project cards and project detail pages shall use the same approved project record and shall clearly distinguish verified facts from editorial copy. |
| FR-08 | Should | The project archive shall support a chronological sequence and season/category labels. A filter shall be provided only if it improves discovery without adding unnecessary interaction. |
| FR-09 | Must | Subsystem content shall reflect the client's current organization and shall explain each discipline in concise public-facing language. |
| FR-10 | Must | Team and alumni pages shall display only client-approved profile details and shall remain usable on touch and keyboard devices. |
| FR-11 | Must | Gallery items shall have accurate captions and alternative text. The enlarged-image viewer shall support close, previous, and next actions by keyboard as well as pointer/touch. |
| FR-12 | Must | Sponsor logos, package names, contribution amounts, and benefits shall only be published after sponsor liaison approval. |
| FR-13 | Must | Contact and recruitment actions shall make it clear what happens after activation. The site shall not display a successful application state unless a real submission destination accepted the application. |
| FR-14 | Must | The contact form shall retain accessible labels, validation, loading, success, and error states. Existing email service behavior shall not be broken by the visual refresh. |
| FR-15 | Should | The recruitment page shall show the actual recruitment status and a working application or contact path. If no submission service is included, it shall route users to an approved alternative and shall not pretend to submit data. |
| FR-16 | Should | The blog shall retain public article browsing, search, and existing articles. Any add/edit/delete administration shall remain out of this phase unless separately approved and secured. |
| FR-17 | Should | The Rocket Wiki/Academy call to action shall accurately describe availability. It shall not promise a live knowledge base while the route is still a coming-soon placeholder. |
| FR-18 | Should | The home page shall use ordinary vertical page scrolling. Scroll-linked effects may reveal content or update a nearby visual, but shall not lock the user into a long pinned sequence or hijack scroll input. |
| FR-19 | Must | Each 3D scene shall have a static image fallback, a loading state, and an error fallback. Core facts and links shall be available without WebGL. |
| FR-20 | Should | A user shall be able to pause/stop nonessential motion, and the site shall honor the operating system's reduced-motion preference. |
| FR-21 | Should | Media shall not autoplay with sound. Large videos and models shall be deferred until near the viewport or requested by the user. |
| FR-22 | Should | Core content such as team, mission, project names, contact links, and calls to action shall remain available if a remote image, video, font, or model host fails. |
| FR-23 | Could | A client-approved content record format may be introduced for projects, people, sponsors, and gallery items to simplify future edits without introducing a full CMS. |
| FR-24 | Must | Unknown page routes shall render a custom 404 page that preserves the shared navigation/footer and links to core pages such as Home, Projects, Team, and Contact. Known public SPA routes shall load directly; unknown routes shall return an appropriate not-found response rather than masquerading as the home page. |

## 9. Visual, interaction, and 3D requirements

### 9.1 Art direction

- Use a restrained space-inspired look: deep charcoal/black, generous negative space, precise lines or orbital cues, and a small, consistent accent palette based on the existing thrustMIT identity.
- Keep the team's real hardware, team photography, and build process central. Space motifs support the story; they should not replace authentic team imagery.
- Use strong display type sparingly and a highly readable body face for long descriptions and technical details.
- Provide visual hierarchy between the new project, past rockets, team work, and support content. The current project should not be buried below a long general introduction.
- Use motion as feedback and storytelling: short fades, restrained parallax, light depth shifts, and a few purposeful model transitions. Avoid constant particle fields, rapid flashing, and motion that makes text harder to read.

### 9.2 3D use

- Prioritize a high-quality 3D moment for the current project/payload and reuse 3D in the archive only where the available models add real value.
- Use supplied models as visual assets, not as a source of unapproved engineering claims. Preserve exact dimensions/proportions unless the client explicitly authorizes an artistic render.
- Prefer web-ready GLB/glTF exports with compressed geometry and textures where the model quality permits. Keep a source copy of each export and a static poster image.
- Load only the model needed for the visible scene. Keep to one actively rendered canvas at a time; stop or pause rendering when off screen, hidden, or no longer animating.
- Provide simple pointer/touch inspection controls only when they are useful. Provide equivalent labeled buttons or explanatory text; do not require drag interaction to learn the payload story.
- Include a low-detail/static fallback for devices with weak graphics support, blocked WebGL, reduced motion, or data-saving settings.
- Proposed initial asset budget: target no more than 8 MB for a single interactive model and textures, and no more than 10 MB of additional 3D data in the first visit. The developers and client may revise these budgets after measuring the supplied models on the agreed target machine.

### 9.2.1 3D and media asset pipeline

- The engineering team may provide raw source files in neutral CAD formats such as STEP (.step/.stp), native SolidWorks parts/assemblies (.sldprt/.sldasm), Fusion 360 project/archive formats (.f3d/.f3z), Blender (.blend), and associated textures, drawings, or neutral exports. Developers shall confirm that required applications and licenses are available before accepting proprietary formats; a neutral STEP export is preferred when native CAD access is unavailable.
- The two developers are responsible for preparing web-ready derivatives: geometry decimation and LOD creation, UV generation or adjustment, texture/material baking, Draco or Meshopt compression where appropriate, export to GLB/glTF, and generation of static .webp and/or .png poster fallbacks. The raw engineering source must be retained unchanged.
- Decimation shall preserve the approved visible shape and distinguishability of important features. The rendered scene budget is at most 150,000 visible triangles on desktop and 75,000 visible triangles on mobile/low-power LOD. Any exception requires a documented visual/performance review and client approval.
- No texture may exceed 2048 × 2048 pixels; use a maximum 1024 × 1024 texture set for the mobile/low-power variant where practical. The 8 MB interactive-model budget includes compressed geometry and textures.
- The page shall use a single active WebGL context across the experience. It shall not create simultaneous canvases for hidden scenes, project cards, or previews. When WebGL is unsupported, unavailable, or over budget, use the static poster.
- Each asset handoff shall include its source filename, optimized export, poster fallback, approved display name/caption, attribution or usage-rights evidence, and a note on whether the model is dimensionally accurate or an approved artistic visualization.

### 9.3 Scroll and motion

- Keep native browser scrolling, anchor links, and touch momentum intact.
- Ensure each major section is understandable without its animation. Content must not be revealed only by a scroll animation that can fail.
- Keep sticky content brief and optional. Avoid duplicating the existing long, viewport-pinned subsystem sequence.
- Use motion to indicate a meaningful transition or focus change; avoid decorative animation that runs continuously without user benefit.

## 10. Non-functional requirements

| ID | Priority | Requirement |
|---|---|---|
| NFR-01 Performance | Must | The page shall remain usable on an ordinary lower-powered laptop and mid-range mobile device. 3D/video shall not block the first text and primary action. |
| NFR-02 Performance | Should | Target Largest Contentful Paint at or below 2.5 seconds, Interaction to Next Paint at or below 200 ms, and Cumulative Layout Shift at or below 0.1. Until OI-13 hardware is locked, use Chrome Stable with Lighthouse's simulated mobile and desktop throttling profiles and a fixed 1280 × 720 viewport for the desktop run. Also run Chrome DevTools at 4× CPU slowdown with cache disabled. Record Chrome/Lighthouse versions, viewport, CPU/network settings, and results for three cold loads; report the median. Repeat on the agreed physical target when available. |
| NFR-03 Performance | Should | Keep the initial view to compressed text, styles, scripts, fonts, and a poster image; do not transfer full video or 3D files before they are needed. Aim for no more than 2.5 MB of first-view transfer, excluding third-party embeds that a user explicitly opens. |
| NFR-04 Performance | Should | Keep active 3D to one scene and one WebGL context, pause it when not visible, and target a stable 30 frames per second or better while actively interacting. Until OI-13 hardware is locked, use Chrome Stable at 1280 × 720 with DevTools 4× CPU slowdown, record the physical GPU/device, and test the same scene under the Lighthouse mobile and desktop profiles in NFR-02. If the scene cannot sustain the target on the agreed device, fall back to the poster. |
| NFR-05 Accessibility | Must | Meet WCAG 2.2 AA for page structure, text contrast, focus visibility, keyboard operation, form labels, error announcements, image alternatives, and motion preference. |
| NFR-06 Responsive | Must | Support a minimum 320 px viewport width through desktop layouts. Text, navigation, images, model controls, and forms shall not require horizontal scrolling. |
| NFR-07 Compatibility | Should | Support current and previous major releases of Chrome, Edge, Firefox, and Safari. The static page experience shall remain readable when WebGL is unavailable. |
| NFR-08 Reliability | Must | Failure of a remote model, image, video, font, or embedded service shall not make the page blank or hide essential information. |
| NFR-09 Security/privacy and asset rights | Must | No secret credentials or administrator password shall be shipped in browser code. If server-side authorization for Blog administration is out of scope, all client-side admin UI/gates and hardcoded secrets in Blog.jsx shall be removed or disabled before release. Public profile data and form collection shall be limited to information approved by the client. Before release, confirm organizational/commercial usage rights for every newly introduced font, texture, shader, model, image, video, or other media asset; do not publish assets with unclear rights. |
| NFR-10 Maintainability | Should | Avoid duplicated project facts across components. Keep content and asset references easy for the two developers and future team maintainers to update. |
| NFR-11 Search/sharing | Should | Provide descriptive page titles, meta descriptions, canonical URLs, sitemap.xml, and robots.txt appropriate to the production site. Public pages shall include OpenGraph and Twitter card metadata. Project and Team routes shared with sponsors shall have stable, static preview images and page-specific titles/descriptions that work when crawlers do not execute JavaScript or WebGL. Retain meaningful image alt text. |
| NFR-12 Content quality | Must | Published text shall have consistent spelling, punctuation, units, season labels, link labels, and approved naming for IREC/Spaceport America Cup. |

## 11. Integrations and operational constraints

- The current contact form posts to /api/send-email and uses Brevo on the server. The redesign may adjust presentation and validation, but shall not expose service credentials or imply delivery when the API reports failure.
- The current Join page validates fields in the browser and then logs the application instead of sending it to a service. Its current confirmation is not evidence of receipt. The client must either approve a real submission destination as separate backend work or approve a truthful contact/application alternative before that page is presented as accepting applications.
- **Must — Blog security release gate:** the Blog currently connects to Supabase from the browser and includes client-side admin gating. If server-side authorization is out of scope for this phase, remove or disable all client-side admin UI/gates and any hardcoded/admin secrets in Blog.jsx before release. A client-side password check is not authorization. If admin functions are to remain available, server-side authorization must be implemented and approved before production release.
- Many current images and videos are hosted remotely. New visual assets should have optimized local or approved CDN versions, stable URLs, a poster/fallback, and an identified content owner.
- Fonts and media may depend on third-party services. The layout shall use sensible fallback fonts and shall not fail when third-party requests are blocked. Before using newly introduced third-party fonts, textures, shaders, models, or media, the developers shall record confirmation that organizational/commercial usage is permitted.
- Hosting, domain, environment variables, email delivery, Supabase data, and published articles are not to be changed as part of a content-only edit without explicit client approval.
- Every review build shall deploy to an isolated preview URL before production cutover. Preview environments shall not write to production content or send real contact/recruitment messages unless explicitly configured and approved for that review.
- Production cutover requires client approval and identification of the previous known-good deployment. After deployment, verify /api/send-email with an approved non-impacting test method, confirm the public Supabase article read query, and open all public routes directly, including project details and the custom 404. If any critical check fails, immediately restore the previous known-good deployment, verify recovery, and investigate the failed release before another cutover.

## 12. Content data model

The developers should keep the following concepts available in one maintainable source. This may remain static data; a CMS is not required.

### Project record

- Stable ID and display name.
- Season/year and project status (current, archived, in progress, or details pending).
- One-sentence summary, full approved overview, and competition/category if confirmed.
- Payload relationship and payload description as separate fields.
- Optional verified metrics, each with unit and internal source/owner.
- Approved achievements, technical report URL, photo gallery, poster image, and optional 3D model.
- Approval owner and last verification date for volatile facts.

### Person record

- Name, approved role, subsystem/group, season, approved portrait and alt text, display order, and only explicitly approved public links.

### Media record

- Asset URL, content type, short title, accurate caption, alternative text, season/event if verified, attribution/usage approval, poster/fallback, and optimization status.

### Sponsor record

- Approved name, logo, current relationship/season, destination link, and optional package/benefits with approval date.

## 13. Acceptance criteria

The client may accept the content and experience refresh when all Must requirements are met and the following review conditions pass:

1. The current project has its own prominent slot and is not mislabeled as Varuna. Varuna appears only as a prior-season project.
2. The rover is described as this year's payload, with no unsupported purpose, capability, measurement, or competition claim.
3. Unknown current-project details are intentionally omitted or clearly marked as pending; no fake metric or filler copy remains.
4. All project cards and detail pages agree on names, years, metrics, awards, payloads, and report links after client fact review.
5. Team, alumni, sponsor, contact, gallery, and subsystem content owners have approved the information shown for them.
6. Every visible route works when opened directly and when navigated with browser controls; existing approved links remain valid.
7. Contact and recruitment interactions provide truthful success/error behavior and a working destination.
8. Every 3D feature has a poster/fallback, does not block text, honors reduced motion, and does not require interaction to access core information.
9. The site remains readable and operable on the agreed desktop and mobile sizes, by keyboard, and with reduced motion enabled.
10. The developers present performance results on the agreed lower-powered target machine and record any budget exceptions for the client's acceptance.
11. No private credentials, unapproved personal details, or unapproved sponsor terms are present in the deployed client bundle or public copy.
12. The client has approved the final facts, copy, images/models, and release candidate.

## 14. Client/developer workflow

1. **Gateway 1 — Baseline and content:** client representative confirms scope, role arrangement, content owners, and verified facts. Unresolved facts are omitted or assigned an approved pending state; they do not become invented copy.
2. **Gateway 2 — Direction review:** developers show a short layout/storyboard and visual direction. Client approval is required before building all pages.
3. **Gateway 3 — Model/performance review:** developers prepare one representative optimized 3D model with poster fallback and review it against the default profiles in NFR-02/NFR-04. Client approves whether the model treatment is accurate and suitable.
4. **Gateway 4 — Preview implementation:** developers deploy every review build to an isolated preview URL and present the home page first, then supporting pages. Client gives consolidated feedback by page/section.
5. **Gateway 5 — Content and release candidate:** technical and time-sensitive copy is reviewed by the relevant team owner; team management or client representative signs off. The full release candidate is reviewed for content, routes, privacy, asset rights, accessibility, performance, and sponsor information.
6. **Gateway 6 — Production cutover:** production deployment proceeds only after client release approval. Developers verify /api/send-email using an approved non-impacting method, the public Supabase read query, and all public routes after deployment. If a critical check fails, immediately roll back to the previous known-good deployment and verify service recovery.

**Launch Fallback Rule:** If OI-01 or OI-02 (current-season project or rover details) remain unapproved by the release freeze date, the refresh shall still launch with the verified “Project details in preparation” state. Do not block the overall refresh on those facts, and do not publish unapproved project or rover claims. The new project retains its dedicated slot; Varuna remains in the previous-season archive.

Decisions and changes that affect scope, cost/time, current-project facts, service integrations, or public commitments shall be recorded in the open-items/decision log below. The requester and teammate can make routine implementation choices; client approval remains necessary for public team claims and release.

## 15. Open items and decisions

| ID | Decision needed | Owner | Status |
|---|---|---|---|
| OI-01 | Current project's official name, season label, project status, competition/event, and one-sentence mission. | Client/current project lead | Open |
| OI-02 | Rover name, approved role as payload, purpose, public-facing description, and which technical details may be disclosed. | Client/payload lead | Open |
| OI-03 | Which 3D models should appear, their formats/source files, texture sizes, intended accuracy, and whether each is approved for public use. | Developers + client/model owners | Open |
| OI-04 | Current project and rover photos/renders, approved captions, permissions, and static poster images. | Client/media owner | Open |
| OI-05 | Verified project archive data, awards, report links, exact season labels, and resolution of the AgniAstra ranking discrepancy. | Project owners/client | Open |
| OI-06 | Whether the site's record-altitude, 50+ member, 95% flight-success, and “India's top” claims are still valid and how they are sourced. | Client/management | Open |
| OI-07 | Current subsystem names and whether Recovery and Ground Systems should appear as standalone groups. | Client/team leadership | Open |
| OI-08 | Team/alumni profile fields, current role checks, and member consent for photos, email, and external links. | Client/team management | Open |
| OI-09 | Whether sponsor package pricing and benefits are current and approved for public display. | Sponsor liaison/client | Open |
| OI-10 | Recruitment status, intake process, and approved application destination. | Client/team management | Open |
| OI-11 | Whether Blog administration is retained with approved server-side authorization or hidden/disabled. If server-side authorization is out of scope, the Section 11 Must security release gate applies: remove or disable client-side admin UI/gates and hardcoded secrets in Blog.jsx before release. | Client + developers | Open |
| OI-12 | Whether the Rocket Wiki/Academy will receive real content in this phase or remain a clearly labeled future resource. | Client | Open |
| OI-13 | Target low-powered laptop and mobile device for performance review; finalize 3D and first-view transfer budgets after model inspection. | Client + developers | Open |
| OI-14 | Named client approver and who may authorize production deployment. | Client | Open |

## 16. Definition of done for this SRS phase

Version 1.0 is the baseline submitted for client sign-off. OI-01 through OI-14 remain open for their named decisions; open project/payload facts do not block implementation or launch when the Section 14 Launch Fallback Rule applies. After sign-off, update this document when approved scope, service integrations, or design direction changes.
