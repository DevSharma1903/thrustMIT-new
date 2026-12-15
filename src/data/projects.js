const pendingReview = 'pending-review';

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
  posterId: 'current-project-pending',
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
  { id: 'varuna', name: 'Varuna', status: 'archived', seasonLabel: 'Previous season', verificationStatus: pendingReview },
  { id: 'vayuvega', name: 'Vayuvega', status: 'archived', verificationStatus: pendingReview },
  { id: 'agniastra', name: 'AgniAstra', status: 'archived', verificationStatus: pendingReview },
  { id: 'altair', name: 'Altair', status: 'archived', verificationStatus: pendingReview },
  { id: 'rayquaza', name: 'Rayquaza', status: 'archived', verificationStatus: pendingReview },
  { id: 'phoenix', name: 'Phoenix', status: 'archived', verificationStatus: pendingReview },
  { id: 'arya', name: 'Arya', status: 'archived', verificationStatus: pendingReview },
  { id: 'vyom', name: 'Vyom', status: 'archived', verificationStatus: pendingReview }
].map((project) => ({
  ...project,
  posterId: `archive-${project.id}`,
  summary: null,
  metrics: [],
  achievements: [],
  mediaIds: []
}));

export const getArchivedProject = (id) => archivedProjects.find((project) => project.id === id);

export const vayuvegaStudyStations = [
  { id: 'nose', index: '01', title: 'Nose', summary: 'Inspect the nose of the archived CAD model.', stop: 0.08 },
  { id: 'forward', index: '02', title: 'Forward airframe', summary: 'Inspect the forward part of the archived CAD model.', stop: 0.36 },
  { id: 'aft', index: '03', title: 'Aft airframe', summary: 'Inspect the rear part of the archived CAD model.', stop: 0.64 },
  { id: 'tail', index: '04', title: 'Fins and tail', summary: 'Inspect the fins and tail of the archived CAD model.', stop: 0.92 }
];
