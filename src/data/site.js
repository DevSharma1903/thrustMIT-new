export const siteInfo = {
  name: 'thrustMIT',
  descriptor: 'Student rocketry',
  affiliation: 'Manipal Institute of Technology',
  locationLabel: 'MANIPAL / INDIA',
  origin: 'https://www.thrustmit.in',
  contactEmail: 'management@thrustmit.in'
};

export const shellContent = {
  skipToContent: 'Skip to content',
  mainNavigationLabel: 'Main navigation',
  footerNavigationLabel: 'Footer navigation',
  contactAction: 'Get in touch',
  openMenuLabel: 'Open navigation',
  closeMenuLabel: 'Close navigation',
  footerContactLabel: 'CONTACT THE TEAM',
  footerEndLabel: 'END OF RECORD',
  footerBuildNote: 'BUILT WITH INTENTION / IN PREPARATION'
};

export const siteNavigation = [
  { label: 'Mission', href: '/#mission', page: 'home' },
  { label: 'Projects', href: '/#projects', page: 'home' },
  { label: 'Team', href: '/team', page: 'team' },
  { label: 'Journal', href: '/blog', page: 'blog' },
  { label: 'Gallery', href: '/gallery', page: 'gallery' }
];

export const footerNavigation = [
  { label: 'Team', href: '/team' },
  { label: 'Alumni', href: '/alumni' },
  { label: 'Join', href: '/join' },
  { label: 'Project archive', href: '/#projects' },
  { label: 'Rocket Wiki', href: '/rocket-wiki' },
  { label: 'Contact', href: '/#contact' }
];

export const notFoundNavigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/#contact' }
];

export const homeContent = {
  hero: {
    index: '00 / TEAM THRUSTMIT',
    title: 'Student\nrocketry.',
    description: 'A student rocketry team at Manipal Institute of Technology.',
    location: 'MANIPAL / INDIA',
    domain: 'ROCKETRY / STUDENT ENGINEERING',
    visualCaption: 'STATUS PLATE / STATIC PREVIEW',
    figureLabel: 'FIG. 01',
    scrollLabel: 'SCROLL TO EXPLORE',
    primaryAction: { label: 'Explore the work', href: '/#projects' },
    secondaryAction: { label: 'Meet the team', href: '/team' }
  },
  mission: {
    index: '01 / MISSION',
    title: 'A team built around making.',
    description: 'Students come together to design, build, test, and learn through rocketry.',
    statement: 'The work is iterative: design, build, test, learn, and begin again.',
    imageLabel: 'TEAM RECORD',
    imageTag: 'THRUSTMIT / MIT'
  },
  currentProject: {
    index: '02 / CURRENT PROJECT',
    title: 'Current project',
    description: 'The current-season project will be introduced here when its approved details are ready.',
    statusLabel: 'STATUS: IN PREPARATION',
    detailsNote: 'The current season has a dedicated project slot. Approved name, mission, and technical information will appear here after review.',
    askAction: 'Ask about the current project',
    payloadLabel: 'PAYLOAD',
    posterCoordinate: '01—02 / ROVER'
  },
  disciplines: {
    index: '03 / ENGINEERING',
    title: 'Work across disciplines',
    description: "A concise index of the team's engineering groups."
  },
  archive: {
    index: '04 / ARCHIVE',
    title: 'Past projects',
    description: 'Historical specifications and results are being reviewed before publication.',
    ariaLabel: 'Past project archive',
    rowFallback: 'Archived project',
    previewLabel: 'SELECTED RECORD',
    previewStatus: 'HISTORICAL DETAILS UNDER REVIEW',
    previewCoordinate: 'ARCHIVE'
  },
  people: {
    index: '05 / PEOPLE',
    title: 'The people behind the work',
    description: 'Meet the current team and visit the alumni archive.',
    roleFallback: 'TEAM',
    actionLabel: 'View the full team'
  },
  media: {
    index: '06 / FIELD NOTES',
    title: 'From the image archive',
    description: "A selection from the team's existing public media collection.",
    imageLabel: 'IMAGE ARCHIVE',
    actionLabel: 'Open the image archive'
  },
  supporters: {
    index: '07 / SUPPORT',
    title: 'Built with support',
    description: 'Sponsor and partnership information is being confirmed for the current season.',
    ariaLabel: 'Sponsor records from the existing website',
    reviewNote: 'Partnership terms and current-season status are not shown here.'
  }
};

export const contactContent = {
  index: '08 / CONTACT',
  title: 'Start a conversation.',
  description: 'Questions about the team, recruitment, or support? Send a note to the team.',
  emailLabel: 'CONTACT THE TEAM',
  fields: [
    { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 120 },
    { name: 'email', label: 'Email', autoComplete: 'email', maxLength: 254, type: 'email' },
    { name: 'message', label: 'Message', maxLength: 5000, type: 'textarea' }
  ],
  submitLabel: 'Send message',
  sendingLabel: 'Sending',
  loadingMessage: 'Sending your message…',
  successMessage: 'Your message was accepted by the contact service.',
  failureSuffix: 'Your message was not sent. Please email'
};

export const routeContent = {
  team: {
    index: '01 / PEOPLE',
    title: 'The team',
    description: "Students and advisors working across the team's engineering disciplines.",
    aside: 'ROSTER / CURRENT RECORD',
    groupTag: 'GROUP',
    recordCount: 'RECORDS',
    recruitmentNote: 'Recruitment details are published when an intake is confirmed.',
    recruitmentAction: 'Recruitment status'
  },
  alumni: {
    index: '02 / ALUMNI',
    title: 'An archive of people',
    description: 'Browse the alumni records by season.',
    aside: 'PEOPLE / SEASONAL ARCHIVE',
    seasonTabLabel: 'Alumni seasons',
    emptyMessage: 'No alumni records are listed for this season.'
  },
  join: {
    index: '03 / RECRUITMENT',
    title: 'Join the team',
    description: 'Recruitment status and contact options.',
    aside: 'APPLICATIONS / NOT OPEN THROUGH THIS PAGE',
    statusBadge: 'RECRUITMENT STATUS / NOT OPEN',
    statusTitle: 'Online recruitment applications are not open through this page right now.',
    statusDescription: 'When the next intake is confirmed, approved application information will be published here. This page does not collect or submit application details.',
    emailAction: 'Email the team manager',
    contactAction: 'Contact form',
    emailSubject: 'thrustMIT recruitment enquiry'
  },
  blog: {
    index: '04 / JOURNAL',
    title: 'Notes from the team',
    description: 'Public articles from the thrustMIT team.',
    aside: 'PUBLIC ARTICLES / SUPABASE READ',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search articles',
    recordLabel: 'RECORDS',
    loading: 'Loading articles…',
    error: 'Articles are temporarily unavailable. Please try again later.',
    empty: 'No public articles are available.',
    untitled: 'Untitled article',
    readAction: 'Read article',
    closeAction: 'Close article'
  },
  gallery: {
    index: '05 / IMAGE ARCHIVE',
    title: 'From the field',
    description: "Browse images from the team's public media collection.",
    asideSuffix: 'PUBLIC MEDIA RECORDS',
    imageRecord: 'IMAGE',
    openImage: 'Open image archive record',
    closeImage: 'Close image viewer',
    previousImage: 'Previous image',
    nextImage: 'Next image'
  },
  wiki: {
    index: '06 / KNOWLEDGE BASE',
    title: 'Rocket Wiki',
    description: 'This resource is being prepared for a future release.',
    aside: 'RESOURCE / IN PREPARATION',
    statusBadge: 'STATUS: IN PREPARATION',
    statusTitle: 'Knowledge resources are being assembled.',
    statusDescription: 'The Rocket Wiki is not available yet. It will appear here when the team has approved material for publication.',
    backAction: 'Back to mission'
  },
  notFound: {
    index: '404 / ROUTE UNAVAILABLE',
    title: 'Page not found',
    description: 'This address does not match a public thrustMIT page.',
    aside: 'REQUEST / NOT RECONCILED',
    links: notFoundNavigation
  }
};

export const projectDetailContent = {
  archiveAction: 'Project archive',
  intro: 'Historical specifications and results are being reviewed before publication.',
  imageLabel: 'ARCHIVE RECORD',
  imageStatus: 'DETAILS / UNDER REVIEW',
  statusIndex: 'RECORD STATUS',
  statusDescription: 'Approved season labels, project specifications, reports, and media will be added after review.',
  returnAction: 'Return to the archive'
};
