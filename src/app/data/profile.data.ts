// All site content lives here. Edit this file to update the portfolio.

export interface Job {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface Feature {
  title: string;
  description: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Surendranath B',
  shortName: 'Surendranath',
  roles: [
    'Angular Developer',
    'Front-End Engineer',
    'UI Developer',
    'Healthcare Billing Domain',
  ],
  tagline:
    'I build fast, reliable Angular applications that turn complex business rules into clear screens people trust.',
  location: 'Chennai, India',
  email: 'buvaneshsurendranath@gmail.com',
  linkedin: 'https://www.linkedin.com/in/surendranath-b-52744790/',
  github: 'https://github.com/surenachu',
  resumeUrl: 'Surendranath-B-Resume.pdf',

  stats: [
    { value: 7, suffix: '', label: 'Years building web apps' },
    { value: 5, suffix: '+', label: 'Years in Angular' },
    { value: 4, suffix: '', label: 'Companies' },
    { value: 18, suffix: '', label: 'Latest Angular version' },
  ],

  about: [
    "I'm a front-end engineer with 7 years of experience building web applications, most of them in Angular.",
    'Right now I work on EMSmart 2.0 at MedExpert Billing, a cloud billing and revenue-cycle platform for EMS (ambulance) providers. I build credit posting and 835 remittance workflows, claim submission tools and data-heavy grids.',
    'Before that, at Centelon, I built JSON-driven dynamic forms with Angular Formly and upgraded apps from Angular 9 to 14.',
  ],
};

export const SKILLS: SkillGroup[] = [
  {
    title: 'Angular',
    icon: '◆',
    items: [
      'Angular 18',
      'Standalone & NgModule',
      'RxJS',
      'NgRx',
      'Reactive Forms',
      'Angular Formly',
      'Lazy loading',
      'HTTP interceptors',
    ],
  },
  {
    title: 'UI Development',
    icon: '◐',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SCSS',
      'ag-Grid',
      'Responsive design',
      'Form validation',
    ],
  },
  {
    title: 'Tools',
    icon: '⚙',
    items: ['Angular CLI', 'Git', 'Yarn / npm', 'Jira', 'CI/CD', 'Unit testing', 'AI coding assistants'],
  },
  {
    title: 'Also worked with',
    icon: '✦',
    items: ['REST APIs', 'PHP', 'MySQL', 'Android (Java)', 'React Native', 'Unity'],
  },
];

export const EXPERIENCE: Job[] = [
  {
    role: 'Software Engineer – Front End',
    company: 'MedExpert Billing',
    period: 'Feb 2025 – Present',
    location: 'Chennai · Hybrid',
    summary:
      'Front-end engineer on the Financials team for EMSmart 2.0, a cloud billing platform for EMS (ambulance) providers.',
    highlights: [
      'Build features in a large Angular 18 app with RxJS, reactive forms, standalone components and HTTP interceptors',
      'Build reusable shared components and data-heavy ag-Grid screens',
      'Deliver credit posting, 835 remittance, claim submission batch and patient merge features',
      'Write unit and requirement-driven test suites for financial logic',
    ],
    tags: ['Angular 18', 'RxJS', 'ag-Grid', 'TypeScript'],
  },
  {
    role: 'Lead Software Engineer',
    company: 'Centelon Solutions',
    period: 'Jul 2021 – Feb 2025',
    location: 'Pune · On-site',
    summary: 'Built the UI for digital onboarding, monitoring and document management products.',
    highlights: [
      'Worked as team lead for the front-end team',
      'Upgraded applications from Angular 9 to Angular 14 and improved their performance',
      'Built JSON-driven dynamic forms with Angular Formly, reused across several projects',
      'Built components from wireframes for the MONITOR web app and the DMS document module',
      'Recognised as a Standout Performer',
    ],
    tags: ['Angular 14', 'Formly', 'REST APIs'],
  },
  {
    role: 'Software Developer',
    company: 'Samtech Devices',
    period: 'Jan 2021 – Jun 2021',
    location: 'Chennai · On-site',
    summary: 'Built web and Android apps for cardiac and sensor medical devices.',
    highlights: [
      'Built a standalone Angular web app and the CARDIOSAM 1.0 web application',
      'Built the Dr.SmartHeart and SENSIT MW1050 Android apps in Java',
    ],
    tags: ['Angular', 'Android', 'PHP'],
  },
  {
    role: 'Software Engineer',
    company: 'Radar Technologies',
    period: 'Dec 2019 – Jan 2021',
    location: 'Chennai · On-site',
    summary: 'Built client web applications end to end.',
    highlights: [
      'Water Security Plan for CUBE, Project Management Consultant, a lead management system and Conybio',
      'Built REST APIs in PHP and MySQL',
    ],
    tags: ['JavaScript', 'jQuery', 'PHP', 'MySQL'],
  },
];

export const FEATURES: Feature[] = [
  {
    title: 'Credit posting & 835 remittance',
    description:
      'Batch workflows with validation, failure indicators and AI-assisted 835 processing settings, so billers can fix problems before posting.',
    tags: ['Angular', 'RxJS', 'ag-Grid'],
  },
  {
    title: 'Claim submission preview',
    description:
      'A preview of encounter-level data before a claim batch is generated, plus search by submission batch number.',
    tags: ['Angular', 'UX'],
  },
  {
    title: 'Patient merge tool',
    description: 'Finds likely duplicate patients with "possible match" logic for 3-point matches and merges them safely.',
    tags: ['Angular', 'Forms'],
  },
  {
    title: 'Dynamic forms engine',
    description:
      'JSON-driven forms with Angular Formly: conditional logic, custom controls and validators, reused across products.',
    tags: ['Formly', 'Reactive Forms'],
  },
  {
    title: 'Reusable UI components',
    description: 'Shared components such as a collapsible "+N more" multi-select dropdown used across feature modules.',
    tags: ['Components', 'SCSS'],
  },
  {
    title: 'Angular 9 → 14 upgrade',
    description: 'Upgraded production apps across several major versions while keeping them stable and faster.',
    tags: ['Angular CLI', 'Performance'],
  },
];
