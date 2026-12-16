export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  image: string;
  demoUrl: string;
  githubUrl?: string;
  live?: boolean;
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  date: string;
  current?: boolean;
  points: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: 'Calibo Inc',
    role: 'AI Engineer Intern',
    location: 'Remote',
    date: 'Aug 2026 – Present',
    current: true,
    points: [
      'Built the backend for a patient triage assistant at government health centres in a 9-member Agile team.',
      'Developed REST APIs for triage workflows, clinical records and multilingual (English/Telugu) symptom intake.',
      'Implemented a deterministic red-flag rule engine that intercepts requests and escalates emergencies first.',
      'Took part in peer code reviews, wrote technical documentation and debugged issues across the stack.',
    ],
    tech: ['REST APIs', 'Rule Engine', 'Multilingual NLU', 'Agile'],
  },
  {
    company: 'AMACS India',
    role: 'Software Engineer Intern',
    location: 'Remote',
    date: 'Oct 2025 – Dec 2025',
    points: [
      'Built the backend of a custom real-estate CRM, replacing a paid third-party SaaS tool (Leadrat).',
      'Designed the PostgreSQL schema and Node.js services with transaction-safe writes (avg. under 200ms).',
      'Built 90+ REST APIs for leads, listings and attendance with role-based access; shipped 12+ features.',
    ],
    tech: ['Node.js', 'PostgreSQL', 'RBAC', 'REST APIs'],
  },
];

export const projects: Project[] = [
  {
    title: 'Clenwise',
    tagline: 'Client operations platform for agencies',
    description:
      'Projects, approvals, files and invoices in one workspace, with a branded portal every client opens without an account. Includes Razorpay/UPI invoicing, lead import, portal analytics and five-level team roles.',
    tech: ['Next.js', 'TypeScript', 'Postgres', 'Row-Level Security', 'Razorpay', 'OAuth'],
    image: '/clenwise.png',
    demoUrl: 'https://clenwise.com',
    live: true,
  },
  {
    title: 'GharTrack',
    tagline: 'Voice-first home design & construction tracker',
    description:
      'Describe your dream home in Telugu, Hindi, Tamil, Kannada or English and get an interactive 3D concept you edit by voice. Then log progress, materials and payments by speaking. Installable PWA built for Build for Bharat.',
    tech: ['TypeScript', 'React', 'Three.js', 'Fastify', 'SQLite', 'Web Speech API', 'Docker', 'PWA'],
    image: '/ghartrack.png',
    demoUrl: 'https://ghartrack.vercel.app',
    githubUrl: 'https://github.com/sashi-does/GharTrack',
  },
  {
    title: 'Amrutam Ayurvedic',
    tagline: 'Doctor consultation booking platform',
    description:
      'A full-stack Ayurvedic consultation platform where users book appointments with doctors, with Redis-backed slot-locking to prevent double bookings.',
    tech: ['Next.js', 'TailwindCSS', 'Redis', 'Postgres', 'Express', 'Resend', 'JWT'],
    image: '/amrutam.png',
    demoUrl: 'https://amrutam-ayurveda-consult.vercel.app',
    githubUrl: 'https://github.com/sashi-does/amrutam-ayurveda-consult',
  },
  {
    title: 'Tubeio',
    tagline: 'Niche-focused video platform',
    description:
      'A video platform for intentional learning, with multi-step onboarding, personalized feeds and a clean, dark-themed UI.',
    tech: ['React.js', 'JavaScript', 'MongoDB', 'TailwindCSS', 'Postgres', 'YouTube API'],
    image: '/tubeio.png',
    demoUrl: 'https://tubeio.vercel.app',
    githubUrl: 'https://github.com/sashi-does/tubeio',
  },
  {
    title: 'OpenSkill',
    tagline: 'Agency landing page & contact system',
    description:
      'An agency landing page and contact system built with Next.js and TypeScript, with Nodemailer email integration for lead capture.',
    tech: ['Next.js', 'TypeScript', 'TailwindCSS', 'Nodemailer'],
    image: '/openskill.png',
    demoUrl: 'https://openskill.in',
    githubUrl: 'https://github.com/sashi-does/openskill',
  },
];
