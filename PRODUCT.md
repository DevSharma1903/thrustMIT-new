# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is visitors exploring thrustMIT's projects and history. They need to understand the team's work and find the project archive. Prospective members, sponsors, technical peers, current members, and alumni are additional audiences established by the SRS.

## Product Purpose

thrustMIT's public website introduces the student rocketry team at Manipal Institute of Technology, presents its work and people, and provides public routes for media, recruitment information, articles, and contact. Success means visitors can navigate verified project and team information and reach the team without relying on WebGL or video.

## Positioning

The site represents thrustMIT, a student rocketry team at Manipal Institute of Technology. No performance, competition, or engineering distinction is asserted here without client approval.

## Operating Context

Visitors browse project history, team and alumni records, public media, recruitment status, and sponsor or contact information from desktop and mobile browsers. The website is a React 18/Vite single-page application with a public Supabase article read and an existing `/api/send-email` contact endpoint.

## Capabilities and Constraints

- Public routes include Home, Team, Alumni, Join, Blog, Gallery, project details, and Rocket Wiki.
- The current-season project has no approved public name or technical details. Its page slot must say “Project details in preparation.” The current payload is a rover; its name, description, and capabilities remain pending.
- Varuna is a previous-season project and appears only in the archive. Archived project metrics, results, and technical claims remain under review unless explicitly approved.
- Blog access is public read-only in the browser; no client-side admin gate or secret may ship.
- The Join route must report the real recruitment state. Contact messages use the existing `/api/send-email` service and must show delivery errors honestly.
- Keep project, subsystem, team, sponsor, and media records in `src/data/`. Do not alter those records during the requested UI redesign.
- Retain the existing email API and its server-side credential boundary. Keep public Supabase reads intact.
- The site must remain usable when remote media, video, fonts, animation, or WebGL are unavailable. This phase adds no analytics or CTA event tracking.

## Brand Commitments

Keep the thrustMIT name and existing logo identity recognizable. The client has supplied a replacement visual direction for this redesign; final visual choices are recorded in the development design brief.

## Evidence on Hand

- `docs/website-redesign-srs.md` Version 1.0 records scope, roles, requirements, verified and pending facts, and release gates.
- `src/data/` contains project, subsystem, team, sponsor, media, navigation, and SEO records; individual historical claims and some media captions remain flagged for review.
- `src/components/Blog.jsx` contains the public Supabase article read.
- `src/components/Contact.jsx` posts `{ name, email, message }` to `/api/send-email`.
- `api/send-email.js` is the existing email service and is outside the redesign write scope.

## Product Principles

- Use client-approved facts; represent unknown project information as pending.
- Make past projects and history easy to explore.
- Keep contact and recruitment outcomes truthful.
- Keep essential information accessible when enhancement assets or browser graphics are unavailable.

## Accessibility & Inclusion

Keep routes, keyboard navigation, visible focus, labeled forms, status messages, and non-WebGL content available to keyboard and touch users. Motion is part of the client's explicit direction for this phase; essential content must remain available without depending on animation.
