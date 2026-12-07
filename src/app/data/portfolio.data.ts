/**
 * Single source of truth for the portfolio's content.
 * Update skills, experience, contact details, etc. here — the components only render this data.
 */

export interface SocialLink {
  label: string;
  icon: string;          // Font Awesome classes, e.g. 'fa-brands fa-github'
  href: string;
  handle: string;        // Short display text
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  icon: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export const PROFILE = {
  name: 'Suresh Jayaraman',
  initials: 'SJ',
  role: 'Full Stack Developer',
  headlineStack: ['Angular', 'React', 'Node.js', 'Python', 'Ionic'],
  intro:
    'I build fast, reliable web and mobile applications end to end — from polished Angular, React and Ionic ' +
    'interfaces to Node.js and Python APIs, plus AI-powered features that make software genuinely useful.',
  yearsExperience: '5+',
  companies: 3,
  currentRole: 'Software Engineer',
  currentCompany: 'Supra Controls Pvt Ltd',
  location: 'Tiruchengode, Namakkal, Tamil Nadu, India',
  shortLocation: 'Tamil Nadu, India',
  email: 'sureshjayaraman1999@gmail.com',
  phone: '+91 75300 30605',
  phoneHref: 'tel:+917530030605',
  // Illustrated (AI anime) portrait; the real photo is images/profile.webp
  photo: 'images/profile-anime.webp',
  availability: 'Open to full-time & freelance roles',
  openTo: ['Full-time', 'Freelance', 'Remote', 'On-site']
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', icon: 'fa-brands fa-github', href: 'https://github.com/bjsuresh', handle: 'github.com/bjsuresh' },
  { label: 'Email',  icon: 'fa-solid fa-envelope', href: `mailto:${PROFILE.email}`, handle: PROFILE.email }
  // Add LinkedIn here, e.g.:
  // { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/<your-handle>', handle: 'linkedin.com/in/<your-handle>' }
];

export const ABOUT_PARAGRAPHS: string[] = [
  `I'm a Full Stack Developer with ${PROFILE.yearsExperience} years of experience building web and mobile ` +
    'applications for industrial and enterprise clients. I work across the whole stack — crafting responsive ' +
    'interfaces in Angular, React and Ionic, and building the Node.js and Python services that power them.',
  'At Supra Controls I build products for alarm management, operator logbooks and real-time process monitoring — ' +
    'from cross-platform mobile apps to analytics dashboards and an AI-powered logbook assistant.',
  'I care about clean, maintainable code, thoughtful UX and shipping on time. I enjoy turning messy requirements ' +
    'into simple, reliable software that people actually like using.'
];

export const SERVICES: Service[] = [
  {
    icon: 'fa-laptop-code',
    title: 'Frontend Engineering',
    description: 'Responsive, accessible interfaces in Angular, React and Vue — from landing pages to data-heavy enterprise dashboards.'
  },
  {
    icon: 'fa-server',
    title: 'Backend & APIs',
    description: 'REST APIs and services with Node.js, Express and Python (FastAPI / Flask) that are clean, well-structured and easy to integrate.'
  },
  {
    icon: 'fa-mobile-screen-button',
    title: 'Mobile Apps',
    description: 'Cross-platform Ionic + Capacitor apps with offline support, push notifications and a smooth, native-like experience.'
  },
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'AI Integration',
    description: 'LLM-powered features and chatbots that turn natural language into real actions inside business applications.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    icon: 'fa-display',
    title: 'Frontend',
    description: 'Modern, responsive and accessible user interfaces.',
    skills: ['Angular', 'React', 'Vue.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / SCSS', 'RxJS']
  },
  {
    icon: 'fa-server',
    title: 'Backend & APIs',
    description: 'Services, REST APIs and business logic.',
    skills: ['Node.js', 'Express.js', 'Feathers JS', 'Python', 'FastAPI', 'Flask', 'REST API design']
  },
  {
    icon: 'fa-mobile-screen-button',
    title: 'Mobile',
    description: 'Cross-platform apps from a single codebase.',
    skills: ['Ionic', 'Capacitor', 'Cordova', 'Hybrid apps', 'Offline-first data', 'Push notifications']
  },
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'AI & LLMs',
    description: 'Bringing language models into real products.',
    skills: ['LLM API integration', 'OpenAI / Claude APIs', 'AI chatbots', 'Prompt engineering']
  },
  {
    icon: 'fa-chart-pie',
    title: 'Data Visualization',
    description: 'Turning operational data into clear insight.',
    skills: ['D3.js', 'Interactive dashboards', 'Real-time monitoring UIs', 'KPI & analytics reports']
  },
  {
    icon: 'fa-code-branch',
    title: 'DevOps & Tools',
    description: 'Shipping and collaborating with confidence.',
    skills: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'CI/CD pipelines', 'npm']
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Supra Controls Pvt Ltd',
    period: '2023 — Present',
    current: true,
    summary: 'Building web, mobile and AI-powered products for industrial alarm management, operator logbooks and real-time process monitoring.',
    highlights: [
      'Developed cross-platform Ionic + Angular + Capacitor apps (SAMA Mobile, E-Logbook) integrated with enterprise REST APIs.',
      'Built Angular web clients for real-time alarm & event analytics with D3.js charts and KPI dashboards.',
      'Delivered web reporting dashboards with React and Python, and an AI-powered logbook assistant chatbot.'
    ],
    stack: ['Angular', 'Ionic', 'Capacitor', 'React', 'Node.js', 'Python', 'D3.js']
  },
  {
    role: 'Web Developer',
    company: 'Coderzbot Innovations',
    period: '2023',
    summary: 'Built responsive web applications and landing pages for clients using modern frontend frameworks.',
    highlights: [
      'Implemented responsive, mobile-first interfaces with Angular and Vue.js.',
      'Worked closely with clients to turn requirements into shipped features on schedule.'
    ],
    stack: ['Angular', 'Vue.js', 'TypeScript', 'SCSS']
  },
  {
    role: 'Web Developer',
    company: 'ViewZource Technologies',
    period: '2021 — 2023',
    summary: 'Delivered websites, landing pages and hybrid mobile apps from concept through deployment.',
    highlights: [
      'Built websites and hybrid mobile apps with Angular, Ionic and Vue.js.',
      'Standardised UI output with a responsive, mobile-first approach and reusable components.'
    ],
    stack: ['Angular', 'Ionic', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3']
  }
];

export const EDUCATION: Education[] = [
  { degree: 'B.E. — Electrical & Electronics Engineering', institution: 'Gnanamani College of Technology', period: '2016 — 2020' },
  { degree: 'Higher Secondary (HSC)', institution: 'A.S.S Matric Higher Secondary School', period: '2014 — 2016' },
  { degree: 'Secondary (SSLC)', institution: 'M.D.V Matric Higher Secondary School', period: '2013 — 2014' }
];

export const PRINCIPLES: string[] = [
  'Own features end to end — from concept through deployment',
  'Mobile-first, responsive and accessible by default',
  'Clean, maintainable code that follows best practices',
  'Clear communication and reliable delivery on deadlines'
];
