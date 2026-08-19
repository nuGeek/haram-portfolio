export const profile = {
  name: 'Haram Shin',
  title: 'Experience Designer & Front-End Developer',
  tagline: 'Designing with Technical Feasibility. Developing with User Centricity.',
  bio: 'I bridge the gap between deep user research, Figma prototyping, and clean code execution. With a background in software development (React, Java) and formal UX/UI training, I build accessible, pixel-perfect digital products that balance user needs, business goals, and technical feasibility.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'harams22@gmail.com',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/nuGeek',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/in/your-profile',
  cvUrl: '#',
};

export const navLinks = [
  { label: 'About', href: '/#about', hash: 'about' },
  { label: 'Experience', href: '/#experience', hash: 'experience' },
  { label: 'Work', href: '/#work', hash: 'work' },
  { label: 'Contact', href: '/#contact', hash: 'contact' },
];

export const pageNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'UX/UI', to: '/ux-ui' },
  { label: 'Web Dev', to: '/web-dev' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Themes', to: '/themes' },
];

export const aboutParagraphs = [
  profile.bio,
  "Recently, I've been leading end-to-end UX discovery, shaping scalable Design Systems, and ensuring strict WCAG 2.1 accessibility compliance — then validating those designs in live HTML/CSS/JS and React prototypes so product teams can ship with confidence.",
];

export const aboutHighlights = [
  [
    'user research',
    'Figma',
    'clean code',
    'React',
    'Java',
    'UX/UI',
    'accessible',
    'pixel-perfect',
    'technical feasibility',
  ],
  [
    'UX discovery',
    'Design Systems',
    'WCAG 2.1',
    'HTML/CSS/JS',
    'React',
  ],
];

export const experiences = [
  {
    id: 'exp-tmr-java',
    period: 'Nov 2025 — Mar 2026',
    title: 'Graduate Java Developer',
    company: 'TMR (Customer Data & Small Business)',
    companyUrl: '#',
    bullets: [
      'Supported cross-functional delivery teams through strict UAT cycles and backend/frontend integration following department restructuring.',
      'Ensured seamless alignment between UI design specifications and Java/React frontend execution.',
    ],
    tech: ['Java', 'React', 'Agile', 'UAT', 'Cross-functional Collaboration'],
  },
  {
    id: 'exp-tmr-web',
    period: 'Mar 2024 — Nov 2025',
    title: 'Graduate Web Developer',
    company: 'TMR (Knowledge & Information Management)',
    companyUrl: '#',
    bullets: [
      'Led the end-to-end UX/UI lifecycle for the TIPPS platform, transforming complex data architecture into clean Figma mockups.',
      'Built responsive live test sites using HTML/CSS/JS and React to validate usability and guarantee strict WCAG 2.1 AA accessibility compliance.',
    ],
    tech: [
      'Figma',
      'Live Prototyping',
      'Design Systems',
      'WCAG 2.1',
      'HTML/CSS/JS',
      'React',
    ],
  },
  {
    id: 'exp-uq-tutor',
    period: '2022 — 2023',
    title: 'University Tutor (Design Computing)',
    company: 'The University of Queensland',
    companyUrl: 'https://www.uq.edu.au',
    bullets: [
      'Mentored university students in Human-Computer Interaction (HCI), User-Centered Design, and Web Development principles.',
      'Facilitated design critiques and usability testing workshops, guiding students through iterative design processes.',
    ],
    tech: ['HCI', 'User-Centered Design', 'Web Development', 'Mentorship'],
  },
];

/** Portfolio tracks — landing gateway cards + dedicated route pages */
export const portfolioTracks = [
  {
    id: 'ux-ui',
    path: '/ux-ui',
    label: 'UX/UI Design Case Studies',
    shortLabel: 'UX/UI',
    cta: 'View UX/UI Case Studies',
    focus:
      'Problem definition, user research, design systems, usability testing, and process.',
    pageTitle: 'UX/UI Design Case Studies',
    pageIntro:
      'Deep dives into discovery, design systems, and usability testing — built for recruiters evaluating UX methodology and process rigor.',
  },
  {
    id: 'web-dev',
    path: '/web-dev',
    label: 'Web Development & Design',
    shortLabel: 'Web Dev',
    cta: 'View Web Dev & Design Work',
    focus:
      'Live demos, code quality, front-end stack, responsiveness, and WCAG implementation.',
    pageTitle: 'Web Development & Design',
    pageIntro:
      'Shipped interfaces and live sites — focused on code quality, responsive layouts, and WCAG front-end implementation.',
  },
];

export const projects = [
  {
    id: 'tipps-ux',
    title: 'TIPPS Overhaul',
    description:
      'An end-to-end accessibility and design overhaul for a high-traffic knowledge management system. Transformed user insights into storyboards, journey maps, and scalable UI pattern libraries.',
    tech: [
      'Figma',
      'Design Systems',
      'WCAG 2.1 AA',
      'Usability Testing',
      'User Research',
    ],
    image: '/images/tipps/tipps-after.png',
    liveUrl: '#',
    repoUrl: '#',
    caseStudyPath: '/ux-ui/tipps-overhaul',
    track: 'ux-ui',
    featured: true,
    inProgress: false,
  },
  {
    id: 'emotion-diary',
    title: 'Emotion Diary App',
    description:
      'A user-centered web app focused on visualizing emotional data. Conducted user research and usability testing to align interactions with user mental models.',
    tech: [
      'User Research',
      'Interaction Design',
      'Data Visualization',
      'Mental Models',
    ],
    image: '/images/project-emotion.svg',
    liveUrl: '#',
    repoUrl: profile.github,
    track: 'ux-ui',
    featured: true,
    inProgress: false,
    hidden: true,
  },
  {
    id: 'tipps-dev',
    title: 'TIPPS Platform (Live Test Site & Front-End)',
    description:
      'Built responsive, live test sites to validate usability and guarantee strict WCAG 2.1 AA compliance. Overcame Oracle B2C legacy framework constraints via scoped CSS isolation and custom keyboard focus management.',
    tech: [
      'Oracle B2C Service',
      'PHP / HTML5',
      'CSS3 (Flexbox)',
      'WCAG 2.1 AA',
      'Keyboard Focus Management',
    ],
    image: '/images/tipps/tipps-after.png',
    liveUrl: '#',
    repoUrl: '#',
    caseStudyPath: '/web-dev/tipps-implementation',
    track: 'web-dev',
    featured: true,
    inProgress: false,
  },
  {
    id: 'my-wedding',
    title: 'Haram & Jana Wedding Website',
    description:
      'Full-lifecycle design and deployment of an interactive online wedding invitation. Customized UI layouts, subtle CSS interactions, and cross-device responsiveness.',
    tech: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Tailwind CSS',
      'Responsive Design',
    ],
    image: '/images/project-tipps.svg',
    liveUrl: 'https://haram-jiyoung-wedding.netlify.app/',
    repoUrl: '#',
    track: 'web-dev',
    featured: true,
    inProgress: false,
  },
  {
    id: 'antioch-church',
    title: 'Brisbane Antioch Church Web Platform',
    description:
      'Re-architected a responsive community web application. Optimized information architecture and integrated dynamic filtering features to boost digital engagement.',
    tech: [
      'WordPress',
      'Information Architecture',
      'UI/UX Optimization',
      'Dynamic Filtering',
    ],
    image: '/images/project-church.svg',
    liveUrl: 'https://www.antiochchurch.org.au/',
    repoUrl: '#',
    track: 'web-dev',
    featured: true,
    inProgress: false,
  },
];

export function getProjectsByTrack(trackId) {
  return projects.filter((p) => p.track === trackId && !p.hidden);
}

export function getAdjacentProjects(projectId) {
  const current = projects.find((p) => p.id === projectId);
  if (!current) return { current: null, prev: null, next: null, track: null };

  const list = getProjectsByTrack(current.track);
  const index = list.findIndex((p) => p.id === projectId);
  const track = portfolioTracks.find((t) => t.id === current.track) ?? null;

  return {
    current,
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
    track,
  };
}

export const tools = [
  {
    name: 'Figma',
    icon: '🎨',
    description: 'Advanced prototyping & design systems',
  },
  {
    name: 'React / React Native',
    icon: '⚛️',
    description: 'Design-to-code frameworks',
  },
  {
    name: 'JavaScript / TypeScript',
    icon: '📜',
    description: 'Application logic & typing',
  },
  { name: 'Java', icon: '☕', description: 'Enterprise development' },
  {
    name: 'HTML5 / CSS3 / Tailwind',
    icon: '🌐',
    description: 'Responsive, mobile-first design',
  },
  {
    name: 'WCAG 2.1',
    icon: '♿',
    description: 'Web accessibility compliance',
  },
  {
    name: 'Git / Jira',
    icon: '🔀',
    description: 'Agile & version control',
  },
];

export const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'UX/UI Track', to: '/ux-ui' },
  { label: 'Web Dev Track', to: '/web-dev' },
  { label: 'Contact', to: '/contact' },
  { label: 'Themes', to: '/themes' },
];
