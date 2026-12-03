// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Indra Wibowo',
  role: 'Software developer',
  location: 'Malang, Indonesia',
  bio: [
    'I’m a software developer with 3+ years of experience building internet banking for Indonesian banks. At PT Infosys Solusi Terpadu, I work on corporate, retail and back-office portals for Bank Jatim, Bank BTN, Bank Victoria and Bank BSN, while studying Computer Science at BINUS University.',
    'My professional work so far has been on the frontend: component libraries, API integration and the pipelines that ship them. Banking showed me how much of a feature lives behind the screen, in approval flows, transaction states and data that has to be exactly right. That’s where I’m growing next, toward backend and full-stack work, building on full-stack projects I’ve made with Node.js, Express and MySQL.',
  ],
}

export const socials = [
  { label: 'Email', href: 'mailto:indra.wibowo2909@gmail.com', text: 'indra.wibowo2909@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/indra-wibowo', text: 'in/indra-wibowo' },
  { label: 'GitHub', href: 'https://github.com/indraxr6', text: 'indraxr6' },
]

export const skillGroups = [
  {
    name: 'Languages',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'PHP', 'Java', 'SQL', 'Shell (Zsh)'],
  },
  {
    name: 'Frameworks & libraries',
    items: [
      'React', 'Next.js', 'Node.js', 'Express', 'Redux', 'TanStack Query', 'Axios',
      'Tailwind CSS', 'Bootstrap', 'Ant Design', 'MUI', 'Chakra UI',
    ],
  },
  {
    name: 'Architecture & tools',
    items: [
      'Microfrontends', 'Module Federation', 'REST APIs', 'Git', 'Docker',
      'OpenShift (OKD)', 'Jenkins', 'GitLab CI/CD', 'Figma',
    ],
  },
]

// Newest first. `end: null` means present.
export const experience = [
  {
    id: 'infosys',
    org: 'PT Infosys Solusi Terpadu',
    role: 'Frontend Developer',
    start: '2023-07',
    end: null,
    points: [
      'Build and maintain corporate internet banking, retail internet banking and back-office admin portals for Bank BTN, Bank Jatim, Bank Victoria and Bank BSN.',
      'Build UI component libraries in React, Next.js and TypeScript using atomic design, so screens stay consistent across teams.',
      'Structure microfrontends and keep remote modules in sync, with clean deployment boundaries between teams.',
      'Take over features mid-development, refactor them to updated Figma designs and clear technical debt on strict release schedules.',
      'Support SIT and UAT with business analysts and QA, and handle CI/CD with Jenkins, GitLab CI and OpenShift (OKD).',
    ],
    projects: ['bale', 'jconnect', 'jatim-retail'],
    skills: [
      'JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Next.js', 'TanStack Query', 'Axios',
      'Ant Design', 'Microfrontends', 'Module Federation', 'REST APIs', 'Git',
      'OpenShift (OKD)', 'Jenkins', 'GitLab CI/CD', 'Figma',
    ],
  },
  {
    id: 'mcpayment',
    org: 'MC Payment Indonesia',
    role: 'Frontend Developer Intern',
    start: '2022-06',
    end: '2022-11',
    points: [
      'Built merchant portal screens for managing client payment profiles and transaction records.',
      'Developed customer-facing components that show real-time transaction status from backend APIs.',
      'Found and fixed UI bugs across the core site flows.',
    ],
    projects: [],
    skills: ['JavaScript', 'HTML', 'CSS', 'REST APIs'],
  },
]

export const education = [
  {
    id: 'binus',
    org: 'BINUS University',
    role: 'Computer Science',
    start: '2024-05',
    end: null,
    points: [],
    skills: [],
  },
  {
    id: 'smk',
    org: 'SMK Telkom Malang',
    role: 'Software Engineering',
    start: '2020-07',
    end: '2023-05',
    points: [
      'Built a full-stack hotel operations app for bookings, room assignments and payment reports.',
      'Built a laundry management web app for tracking daily operations.',
    ],
    skills: ['React', 'Node.js', 'Express', 'SQL', 'PHP', 'Tailwind CSS'],
  },
]

// Newest first.
export const projects = [
  {
    id: 'whatsapp-wrapped',
    title: 'WhatsApp Chat Wrapped',
    context: 'Personal project',
    start: '2026-07',
    end: '2026-09',
    summary:
      'A Spotify Wrapped-style recap of an exported WhatsApp chat: reply habits, emoji and media leaderboards, call stats and topic detection. Everything runs in the browser, so the chat never leaves your device.',
    points: [
      'Wrote a parser that handles real exports: iOS vs. Android formats, multilingual system messages and invisible Unicode characters.',
      'Detects topics offline with custom regex and dialect-aware stopword filtering, with no AI API.',
    ],
    skills: ['React', 'TypeScript'],
    links: [
      { label: 'Live site', href: 'https://whatsapp-wrapped-lake.vercel.app/' },
      { label: 'Source', href: 'https://github.com/indraxr6/whatsapp-wrapped' },
    ],
  },
  {
    id: 'bale',
    title: 'Bank BTN Balé Bisnis: Balé Energi',
    context: 'Infosys, sole frontend developer',
    start: '2026-06',
    end: null,
    summary:
      'A module in BTN’s corporate banking portal that digitizes LPG distribution: merchant registration, gas cylinder orders, stock tracking, payment by transfer or virtual account, and transaction monitoring.',
    points: [
      'Took over the frontend at about 30% complete on a tight deadline and brought it to UAT on my own.',
      'Re-sliced components to match a major Figma redesign and cleared the existing technical debt.',
    ],
    skills: ['React', 'TypeScript', 'Figma', 'Git'],
    links: [],
    note: 'Private, under NDA',
  },
  {
    id: 'jatim-retail',
    title: 'Bank Jatim Retail Internet Banking',
    context: 'Infosys, frontend developer',
    start: '2023-11',
    end: '2024-02',
    summary:
      'A web banking portal for individual Bank Jatim customers: accounts, transfers, bill payments, tax and purchases.',
    points: [
      'Owned the hotel booking integration and Account Goal, a savings goal calculator.',
      'Delivered every assigned module on time inside a microfrontend setup, using TanStack Query and Axios for data and MVC to keep UI separate from logic.',
    ],
    skills: ['React', 'TypeScript', 'TanStack Query', 'Axios', 'Microfrontends'],
    links: [],
    note: 'Private, under NDA',
  },
  {
    id: 'jconnect',
    title: 'Bank Jatim JConnect Internet Banking Business',
    context: 'Infosys, frontend developer',
    start: '2023-07',
    end: '2025-09',
    summary:
      'Corporate internet banking for institutions: batch payroll, account management, bill payments and multi-level approval workflows for organizations with many users.',
    points: [
      'Built most of the core modules and set up the shared UI component templates the team built on.',
      'Sped up delivery of transfers, bill payments, local taxes and investment accounts.',
      'Handled complex payroll forms and approval steps, and deployments through Jenkins and OpenShift.',
    ],
    skills: ['React', 'TypeScript', 'Ant Design', 'CSS', 'Jenkins', 'OpenShift (OKD)'],
    links: [],
    note: 'Private, under NDA',
  },
]

export const certifications = [
  'Information Technology Specialist: JavaScript',
  'MTA: Introduction to Programming using HTML and CSS',
  'HackerRank: JavaScript (Basic), React (Basic)',
  'TOEIC: Listening and Reading',
  'Semifinalist, BIONIX Student Information System Expo (ITS)',
]

// Set to true to show the Certifications section (and its nav link) again.
export const SHOW_CERTIFICATIONS = false
