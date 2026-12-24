import { archivedProjects, currentProjectPosterId } from './projects.js';

export const heroLogo = {
  src: '/thrustmit-logo.png',
  width: 1225,
  height: 336
};

export const vayuvegaStudyPoster = {
  src: '/posters/current-project-study.webp',
  alt: 'Static horizontal view of the prior-season Vayuvega airframe CAD study.'
};

export const homeEarthVisual = {
  posterSrc: '/posters/hero-earth-poster.webp',
  dayWestSrc: '/posters/earth-day-west.webp',
  dayEastSrc: '/posters/earth-day-east.webp',
  nightMapSrc: '/posters/earth-night-lights.webp',
  cloudMapSrc: '/posters/earth-clouds.webp',
  alt: 'Earth at the day and night boundary, with a blue atmospheric rim and city lights on the dark side',
  source: 'Visual direction from the supplied reference; NASA Blue Marble surface, clouds, and Earth at Night imagery'
};

// Existing hero video slides.
export const heroSlides = [
  {
    videoUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/video/vid2.mp4",
    title: "Defying Gravity",
    subtitle: "Pioneering the future of space exploration through innovation"
  },
  {
    videoUrl: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/video/vid1.mp4",
    title: "Beyond Mach",
    subtitle: "Excellence and relentless pursuit of the impossible"
  }
];

// Existing featured external and hosted media.
export const mediaItems = [
  { 
    type: 'youtube', 
    id: 'cdoSWKQIHuc', 
    title: 'Launch To Survive',
    subtitle: 'Episode 1: Pilot',
    size: 'large'
  },
  { 
    type: 'youtube',
    id: 'JitTxBJrcqw', 
    title: 'VayuVega',
    subtitle: 'Video Challenge',
    size: 'medium'
  },
  { 
    type: 'instagram-video', 
    url: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/video/spark.mp4', 
    title: 'Working on it',
    subtitle: 'Mom: What do you even do in college??',
    size: 'medium',
    link: 'https://www.instagram.com/p/DUlzhbwk3TD/',
  },
  {
    type: 'youtube', 
    id: 'PFUFqONfS50', 
    title: 'AgniAstra',
    subtitle: 'Video Challenge',
    size: 'third'
  },
  {
    type: 'youtube',
    id: 'h6kPj1NTjTo',        
    title: 'Altair',
    subtitle: 'Video Challenge',
    size: 'third'
  },
  {
    type: 'instagram-video',
    url: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/video/topview.mp4', 
    title: 'Project Kali',
    subtitle: 'N-class motor test',
    size: 'third',
    link: 'https://www.instagram.com/p/DVV5v-2k-bV/',
  },
];

// Existing gallery records. Captions should be reviewed against the actual assets.
export const galleryItems = [
    { id: 0, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i1.jpg", title: "Launch Day Success", description: "Our team's first successful rocket launch at the regional competition in 2024. A moment of pride and achievement." },
    { id: 2, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i3.webp", title: "Team Assembly", description: "The entire crew working together on rocket assembly in our lab. Teamwork makes the dream work." },
    { id: 1, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i2.webp", title: "Pre-Flight Preparation", description: "Final checks and calibration before the big launch at nationals. Precision and attention to detail matter." },
    { id: 3, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i4.webp", title: "Engine Test Fire", description: "Static fire test of our custom-built rocket engine. Testing our innovation under pressure." },
    { id: 4, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i5.webp", title: "Recovery System Deploy", description: "Successful parachute deployment during a test flight. Safety first, always." },
    { id: 5, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i6.webp", title: "Award Ceremony", description: "Receiving first place trophy at the State Rocketry Championship. Celebrating our victory." },
    { id: 6, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i7.webp", title: "Wind Tunnel Testing", description: "Aerodynamic testing of our rocket design in the university wind tunnel. Science in action." },
    { id: 7, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i8.webp", title: "Mission Control", description: "Team monitoring telemetry data during a live launch sequence. Every second counts." },
    { id: 8, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i9.webp", title: "Payload Integration", description: "Installing scientific instruments into the payload bay. Precision engineering at its finest." },
    { id: 9, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i10.webp", title: "Post-Launch Analysis", description: "Reviewing flight data and performance metrics after recovery. Learning from every mission." },
    { id: 10, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i11.jpeg", title: "Team Celebration", description: "Celebrating a successful launch and mission accomplishment. Hard work pays off." },
    { id: 11, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i12.jpeg", title: "Ground Operations", description: "Team coordinating launch sequences and safety protocols. Preparation is everything." },
    { id: 12, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i13.jpeg", title: "Rocket Assembly", description: "Assembling the rocket components in our workshop. Building dreams piece by piece." },
    { id: 13, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i14.jpeg", title: "Launch Pad Setup", description: "Setting up the launch pad and safety perimeter. Ready for liftoff." },
    { id: 14, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i15.jpeg", title: "Team Strategy Meeting", description: "Planning session before a major competition. Strategy and execution go hand in hand." },
    { id: 15, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i16.jpg", title: "Rocket Transport", description: "Carefully transporting our rocket to the launch site. Every detail matters." },
    { id: 16, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i17.jpg", title: "Telemetry Setup", description: "Installing telemetry systems for real-time data during flight. Knowledge is power." },
    { id: 17, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i18.jpeg", title: "Rocket Design Review", description: "Team reviewing CAD models and design schematics. Innovation starts with great design." },
    { id: 18, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i19.jpg", title: "Safety Briefing", description: "Conducting a safety briefing before launch operations. Safety is our top priority." },
    { id: 19, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i20.jpg", title: "Rocket Recovery", description: "Team recovering the rocket post-flight. Every mission is a learning opportunity." },
    { id: 20, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i21.jpg", title: "Team Training", description: "Hands-on training session for new team members. Building skills for future success." },
    { id: 21, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i22.jpg", title: "Rocket Painting", description: "Applying final paint and decals to the rocket. Attention to detail in every aspect." },
    { id: 22, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i23.jpg", title: "Launch Countdown", description: "Final countdown moments before liftoff. The excitement is palpable." },
    { id: 23, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i24.jpg", title: "Rocket Testing", description: "Conducting pre-launch tests on rocket systems. Ensuring everything is go for launch." },
    { id: 24, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i25.jpg", title: "Team Huddle", description: "Motivational huddle before a big launch. United we stand, divided we fall." },
    { id: 25, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i26.jpg", title: "Rocket Inspection", description: "Thorough inspection of rocket components before flight. Quality assurance is key." },
    { id: 26, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i27.jpg", title: "Launch Success", description: "Celebrating a flawless launch and mission success. Onward and upward!" },
    { id: 27, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i28.webp", title: "Rocket Design Session", description: "Brainstorming and sketching new rocket designs. Creativity fuels innovation." },
    { id: 28, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i29.webp", title: "Team Bonding", description: "Team outing to celebrate a successful competition season. Building camaraderie off the field." },
    { id: 29, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i30.webp", title: "Rocket Calibration", description: "Calibrating onboard instruments for accurate data collection. Precision is everything." },
    { id: 30, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i31.webp", title: "Launch Day", description: "The big day has arrived! Team ready for rocket launch at the competition site." },
    { id: 31, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i32.webp", title: "Rocket Assembly Line", description: "Streamlined assembly process in our workshop. Efficiency leads to excellence." },
    { id: 32, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i33.webp", title: "Team Briefing", description: "Pre-launch briefing to align on roles and responsibilities. Clear communication is vital." },
    { id: 33, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i34.webp", title: "Rocket Transport to Launch Site", description: "Carefully moving our rocket to the launch pad. Every step is crucial." },
    { id: 34, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i35.webp", title: "Final Countdown", description: "The team gathers for the final countdown before launch. Anticipation builds." },
    { id: 35, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i36.webp", title: "Rocket Launch", description: "Liftoff! Our rocket soars into the sky, marking another successful mission." },
    { id: 36, src: "https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/gallery/i37.webp", title: "Post-Launch Debrief", description: "Team analyzing launch data and performance metrics. Continuous improvement is our goal." }
  ];

export const homeGalleryItems = galleryItems.slice(0, 8);

export const aboutTeamImage = {
  id: 'about-team-photo',
  type: 'image',
  src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/about/team.JPG',
  alt: 'thrustMIT team photo'
};

export const projectArchiveMediaCandidates = [
  { id: 'vayuvega-card-render', projectId: 'vayuvega', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/vayu.png', approvalStatus: 'review-required' },
  { id: 'agniastra-card-render', projectId: 'agniastra', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/agni.png', approvalStatus: 'review-required' },
  { id: 'altair-card-render', projectId: 'altair', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/altair.png', approvalStatus: 'review-required' },
  { id: 'rayquaza-card-render', projectId: 'rayquaza', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/ray.png', approvalStatus: 'review-required' },
  { id: 'phoenix-card-render', projectId: 'phoenix', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/pheo.png', approvalStatus: 'review-required' },
  { id: 'arya-card-render', projectId: 'arya', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/arya.png', approvalStatus: 'review-required' },
  { id: 'vyom-card-render', projectId: 'vyom', src: 'https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/projects/vyom.png', approvalStatus: 'review-required' },
  { id: 'vayuvega-detail-render', projectId: 'vayuvega', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/vayuvega_Uo8rkzyzy.png?updatedAt=1753918489502', approvalStatus: 'review-required' },
  { id: 'agniastra-detail-render', projectId: 'agniastra', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/rocket%20render%20thrustmit_TNOILvtU5.png?updatedAt=1753908331004', approvalStatus: 'review-required' },
  { id: 'altair-detail-render', projectId: 'altair', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/altair_IoG2kLg-73.png?updatedAt=1753914870160', approvalStatus: 'review-required' },
  { id: 'rayquaza-detail-render', projectId: 'rayquaza', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/rayquaza_2-xs2pG3B.png?updatedAt=1753914869235', approvalStatus: 'review-required' },
  { id: 'phoenix-detail-render', projectId: 'phoenix', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/phoenix_8Nh7jG9bA_8isaJXVLu.png?updatedAt=1753914869369', approvalStatus: 'review-required' },
  { id: 'arya-detail-render', projectId: 'arya', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/arya_K-kwONsP_.png?updatedAt=1753914869619', approvalStatus: 'review-required' },
  { id: 'vyom-detail-render', projectId: 'vyom', src: 'https://ik.imagekit.io/wns4q4r9n2/Projects/Renders/vyom_hcjagHclU_JJM559muPW.png?updatedAt=1753914869355', approvalStatus: 'review-required' }
];
// Static, non-technical posters used until client-approved renders/models are supplied.
export const staticPosters = [
  {
    id: currentProjectPosterId,
    src: '/posters/current-project-pending.webp',
    alt: 'Editorial poster for the thrustMIT project archive.',
    approvalStatus: 'approved-placeholder'
  },
  ...archivedProjects.map((project) => ({
    id: project.posterId,
    src: `/posters/archive-${project.id}.webp`,
    alt: `Editorial placeholder poster for ${project.name}; historical details are under review.`,
    approvalStatus: 'approved-placeholder'
  }))
];

export const getStaticPoster = (id) => staticPosters.find((poster) => poster.id === id);

// Promoted to approved URLs only after the source model and matching poster pass review.
export const currentProjectStage = {
  status: 'source-model-pending',
  desktopModelUrl: null,
  mobileModelUrl: null,
  posterUrl: staticPosters.find((poster) => poster.id === currentProjectPosterId)?.src || null,
  posterAlt: staticPosters.find((poster) => poster.id === currentProjectPosterId)?.alt || '',
  posterMatchesModel: false
};
