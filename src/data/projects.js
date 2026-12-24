const pendingReview = 'pending-review';
export const currentProjectPosterId = 'current-project-pending';

export const currentProject = {
  id: 'current',
  name: null,
  status: 'current',
  displayStatus: 'Project details in preparation',
  season: null,
  summary: null,
  category: null,
  competition: null,
  mediaIds: [],
  metrics: [],
  achievements: [],
  posterId: currentProjectPosterId,
  payload: {
    type: 'rover',
    displayName: 'Rover',
    displayStatus: 'Payload details in preparation',
    name: null,
    status: pendingReview,
    description: null,
    mediaIds: []
  },
  pendingFields: ['name', 'season', 'summary', 'competition', 'payload.name', 'payload.description']
};

export const archivedProjects = [
  {
    id: "varuna",
    name: "Varuna",
    seasonLabel: "2025–26",
    summary: "Varuna was a high-power rocketry project from the 2025–26 season.",
    metrics: [],
    achievements: []
  },
  {
    id: "vayuvega",
    name: "Vayuvega",
    seasonLabel: "2024–25",
    summary: "Vayuvega was thrustMIT's second 30K COTS class rocket, launched at the 2025 IREC. Vayuvega achieved an apogee of 29,432 feet and was subsequently recovered with no damage to the airframe and systems. Vayuvega featured a payload experiment aiming to validate real-time visual tracking in extreme flight conditions, for which the team won the 2nd Place Prize in the SDL Payload Challenge. Project Vayuvega achieved 4th position in the 30K COTS category and 22nd overall at the 2025 IREC.",
    category: "30K COTS",
    metrics: [
      ["Apogee", "29,432 ft"],
      ["Length", "3.50 m"],
      ["Diameter", "126 mm"],
      ["Wet mass", "36.80 kg"],
      ["Motor", "Aerotech 05500X-PS"],
      ["Payload", "Real-time 3D Visual Tracking System"],
    ],
    achievements: ["4th in 30K COTS, 2nd Place SDL Payload Challenge"],
    reportUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/technical-report/Vayuvega.pdf"
  },
  {
    id: "agniastra",
    name: "AgniAstra",
    seasonLabel: "2023–24",
    summary: "AgniAstra was thrustMIT's debut entry in the 2024 Spaceport America Cup under the 30K COTS category. Featuring a glass fibre and carbon fibre airframe with an Aluminium 6061 internal structure, it carried a CanSat payload to conduct real-time pose estimation via computer vision. The SRAD modular flight computer managed recovery, data logging, and telemetry. Project AgniAstra ranked as Asia's top 30K COTS team.",
    category: "30K COTS",
    metrics: [
      ["Apogee", "17,010 ft"],
      ["Length", "3.19 m"],
      ["Diameter", "124 mm"],
      ["Wet mass", "32.21 kg"],
      ["Motor", "Cesaroni N5800-P"],
      ["Payload", "3D Vision & Pose Estimation"],
    ],
    achievements: ["Asia's Top 30K COTS Team"],
    reportUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/technical-report/agniastra.pdf"
  },
  {
    id: "altair",
    name: "Altair",
    seasonLabel: "2022–23",
    summary: "Altair was thrustMIT's 10K COTS submission to the 2023 Spaceport America Cup. The rocket featured leading-edge extended fins and crankshaft-airbrakes to optimize flow separation. Project Altair was our most accurate launch with a 0.51% percentage error in apogee, reaching 10,331 ft.",
    category: "10K COTS",
    metrics: [
      ["Apogee", "10,331 ft"],
      ["Length", "2.71 m"],
      ["Diameter", "150 mm"],
      ["Wet mass", "30.20 kg"],
      ["Motor", "Cesaroni M3400-P"],
      ["Payload", "3-DoF Stewart Platform"],
    ],
    achievements: ["0.51% Apogee Error"],
    reportUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/technical-report/Altair.pdf"
  },
  {
    id: "rayquaza",
    name: "Rayquaza",
    seasonLabel: "2021–22",
    summary: "Rayquaza was thrustMIT's 4th developed rocket and project entry to the 2022 Spaceport America Cup. Comprising a carbon fibre airframe and Aluminium 6063 internal structure, Project Rayquaza was our first ever rocket to reach 10,000 ft. Rayquaza came 4th in the James Barrowman Award with a percentage error of less than 0.3%.",
    category: "10K COTS",
    metrics: [
      ["Apogee", "11,662 ft"],
      ["Length", "2.76 m"],
      ["Diameter", "150 mm"],
      ["Wet mass", "29.73 kg"],
      ["Motor", "Cesaroni M3400-P"],
      ["Payload", "Acoustic Dampening of CNT"],
    ],
    achievements: ["4th James Barrowman Award"],
    reportUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/technical-report/rayquaza.pdf"
  },
  {
    id: "phoenix",
    name: "Phoenix",
    seasonLabel: "2020–21",
    summary: "Phoenix was thrustMIT's 3rd rocket and official entry to the 2021 Spaceport America Cup. With a carbon fibre airframe and glass fibre Avionics Bay, the rocket featured a functional payload experiment aiming to accurately measure and log vibrations experienced by a CanSat during flight using a piezoelectric transducer. Project Phoenix achieved 7th position in the 10K COTS category and 16th position overall.",
    category: "10K COTS",
    metrics: [
      ["Apogee", "10,000 ft"],
      ["Length", "3.20 m"],
      ["Diameter", "150 mm"],
      ["Wet mass", "38.10 kg"],
      ["Motor", "Cesaroni N2200-P"],
      ["Payload", "Piezo-Electric Device to detect Vibrations"],
    ],
    achievements: ["7th in 10K COTS, 16th Overall"]
  },
  {
    id: "arya",
    name: "Arya",
    seasonLabel: "2018–19",
    summary: "Arya, launched at the 2019 Spaceport America Cup, was our 2nd rocket made entirely out of carbon fibre with a target apogee of 3 km. It featured Aluminium 6061-T6 bulkheads and centering rings. The team successfully launched Lapwing II, a subscale rocket used to test recovery systems. Project Arya featured an in-house reefing mechanism to optimize recovery operations.",
    category: "10K COTS",
    metrics: [
      ["Apogee", "2,047 ft"],
      ["Length", "2.45 m"],
      ["Diameter", "140 mm"],
      ["Wet mass", "22.36 kg"],
      ["Motor", "Aerotech M1845-P"],
      ["Payload", "Non-Newtonian Fluid Damper"],
    ],
    achievements: ["Carbon Fibre Construction"]
  },
  {
    id: "vyom",
    name: "Vyom",
    seasonLabel: "2017–18",
    summary: "Vyom was our first rocket, launched at the 2018 Spaceport America Cup. It featured a glass fibre airframe, couplers and fin attachments, and a nose tip made of ABS. It reached an apogee of 1.2 km. Project Vyom won the Best Debutant Award at the 2018 SA Cup.",
    category: "10K COTS",
    metrics: [
      ["Apogee", "3,937 ft"],
      ["Length", "2.54 m"],
      ["Diameter", "150 mm"],
      ["Wet mass", "26.00 kg"],
      ["Motor", "Aerotech M1845-P"],
      ["Payload", "Non Functional"],
    ],
    achievements: ["Best Debutant Award 2018"],
    reportUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/technical-report/Vyom.pdf"
  }
].map((project) => ({
  ...project,
  status: 'archived',
  posterId: `archive-${project.id}`,
  mediaIds: []
}));

export const getArchivedProject = (id) => archivedProjects.find((project) => project.id === id);

export const vayuvegaStudyStations = [
  { id: 'nose', index: '01', title: 'Nose', summary: 'Inspect the nose of the archived CAD model.', stop: 0.08 },
  { id: 'forward', index: '02', title: 'Forward airframe', summary: 'Inspect the forward part of the archived CAD model.', stop: 0.36 },
  { id: 'aft', index: '03', title: 'Aft airframe', summary: 'Inspect the rear part of the archived CAD model.', stop: 0.64 },
  { id: 'tail', index: '04', title: 'Fins and tail', summary: 'Inspect the fins and tail of the archived CAD model.', stop: 0.92 }
];
