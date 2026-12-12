# Legacy Website Claims — Review Queue

This file quarantines claims removed from public project and About content during the data migration. These values came from existing website components and have not been independently verified. The client and relevant project owner must confirm each claim before it returns to public content. Omitted claims remain absent from `src/data/projects.js` and rendered pages.

| Record | Existing website claim | Source in repository | Review state |
|---|---|---|---|
| Vayuvega | 29,432 ft apogee; fourth in 30K COTS; second in the SDL Payload Challenge; 22nd overall; Aerotech 05500X-PS motor; real-time 3D visual tracking payload; 2024–25 season. | `src/components/About.jsx`, `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Confirm metrics, placements, motor, payload description, season, and report. |
| AgniAstra | 17,010 ft apogee; 2023–24 season; “seventh globally” in About copy; “Asia's top 30K COTS team” in project detail copy; Cesaroni N5800-P motor; 3D vision/pose estimation payload. | `src/components/About.jsx`, `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Ranking language conflicts across source copy. Confirm every claim and technical field. |
| Altair | 10,331 ft apogee; 0.51% apogee error; 2022–23 season; Cesaroni M3400-P motor; 3-DoF Stewart Platform payload. | `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Confirm metrics, season, motor, and payload. |
| Rayquaza | 11,662 ft apogee; fourth in the James Barrowman Award; less than 0.3% apogee error; 2021–22 season; Cesaroni M3400-P motor; CNT acoustic damping payload. | `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Confirm results, season, motor, and payload. |
| Phoenix | 10,000 ft apogee; seventh in 10K COTS and 16th overall; 2020–21 season; Cesaroni N2200-P motor; piezoelectric vibration payload. | `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Confirm results, season, motor, and payload. |
| Arya | 2,047 ft achieved altitude and 3 km target apogee; 2018–19 season; Aerotech M1845-P motor; non-Newtonian fluid damper payload. | `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Source copy also describes the target as 3 km. Confirm measured/target values, season, motor, and payload. |
| Vyom | 3,937 ft in project metrics and 1.2 km in descriptive copy; Best Debutant Award; 2017–18 season; Aerotech M1845-P motor. | `src/components/Projects.jsx`, `src/components/ProjectDetail.jsx` | Unverified. Confirm altitude units/value, award wording, season, and motor. |
| About page | “India's top rocketry team”; 30,000 ft record altitude; 50+ students; 95% flight success; additional 2018–19 design/professionalism recognitions. | `src/components/About.jsx` | Unverified. Confirm scope, date, definitions, and source or leave unpublished. |
| Varuna | Previous-season project, confirmed by the client. Existing page also listed 2025–26 and marked fields TBA. | Client correction; `src/components/Projects.jsx`, `src/components/VarunaModal.jsx` | Archive status confirmed. Verify season and technical details separately before publishing. |

## Approval record

The current project lead or relevant project owner should provide a source for each metric, result, season, motor, payload, or award. Management/client representative records approval and date before a claim is restored. Do not move unapproved values back into the public data modules.
