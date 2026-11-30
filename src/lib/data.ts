/**
 * Single source of content. Everything here is taken from the résumé PDFs
 * (text + embedded hyperlinks). Components only read from this file.
 */

export const PROFILE = {
  name: "Md. Faisal Ahmed",
  first: "Faisal",
  initials: "FA",
  role: "Full Stack Developer",
  email: "faisalahmed4417@gmail.com",
  phone: "+8801876141732",
  phoneHref: "tel:+8801876141732",
  location: "Chandgoan, Chittagong",
  resumeSummary:
    "Full stack developer with internship experience building and deploying web applications using React, Next.js, Node.js, Express.js, and MongoDB. Experience includes frontend development, REST API integration, code reviews, and task coordination. Promoted to Development Team Co-Lead during the internship.",
  extraLine:
    "Delivered a webinar on MERN stack development and received the Intern of the Month award in December 2025.",
  github: "https://github.com/faisalahmed3",
  linkedin: "https://www.linkedin.com/in/faisal-ahmed4417/",
  resume: "/Md_Faisal_Ahmed_Resume.pdf",
  languages: "English (Fluent), Bangla (Native), Hindi (Fluent)",
  degree: "BSc in Computer Science and Engineering",
  school: "East Delta University",
  years: "2022 – 2026",
  validTill: "2026",
  dept: "CSE",
  quote:
    "Promoted to Co-Lead within the first month, coordinating tasks and reviewing code for the development team.",
} as const;

export const NAV = [
  { id: "about", label: "About", n: "01" },
  { id: "skills", label: "Skills", n: "02" },
  { id: "work", label: "Work", n: "03" },
  { id: "experience", label: "Experience", n: "05" },
  { id: "achievements", label: "Achievements", n: "06" },
  { id: "contact", label: "Contact", n: "07" },
] as const;

/* ------------------------------------------------------------------ skills */

export type Family = "Languages" | "Frontend" | "Backend & Data" | "Tools" | "Concepts";

export interface Skill {
  id: string;
  name: string;
  symbol: string;
  family: Family;
}

export const FAMILIES: Family[] = ["Languages", "Frontend", "Backend & Data", "Tools", "Concepts"];

export const SKILL_GROUPS: { family: Family; skills: Omit<Skill, "family">[] }[] = [
  {
    family: "Languages",
    skills: [
      { id: "cpp", name: "C++", symbol: "Cp" },
      { id: "c", name: "C", symbol: "Cc" },
      { id: "javascript", name: "JavaScript", symbol: "Js" },
    ],
  },
  {
    family: "Frontend",
    skills: [
      { id: "react", name: "React.js", symbol: "Re" },
      { id: "nextjs", name: "Next.js", symbol: "Nx" },
      { id: "tailwind", name: "Tailwind CSS", symbol: "Tw" },
      { id: "reactrouter", name: "React Router", symbol: "Rr" },
      { id: "vite", name: "Vite", symbol: "Vi" },
    ],
  },
  {
    family: "Backend & Data",
    skills: [
      { id: "nodejs", name: "Node.js", symbol: "No" },
      { id: "express", name: "Express.js", symbol: "Ex" },
      { id: "rest", name: "REST APIs", symbol: "Rs" },
      { id: "mongodb", name: "MongoDB", symbol: "Mg" },
    ],
  },
  {
    family: "Tools",
    skills: [
      { id: "git", name: "Git", symbol: "Gt" },
      { id: "github", name: "GitHub", symbol: "Gh" },
      { id: "vercel", name: "Vercel", symbol: "Ve" },
      { id: "netlify", name: "Netlify", symbol: "Nl" },
      { id: "firebase", name: "Firebase", symbol: "Fb" },
      { id: "figma", name: "Figma", symbol: "Fg" },
      { id: "axios", name: "Axios", symbol: "Ax" },
      { id: "emailjs", name: "EmailJS", symbol: "Em" },
    ],
  },
  {
    family: "Concepts",
    skills: [
      { id: "dsa", name: "Data Structures", symbol: "Ds" },
      { id: "algorithms", name: "Algorithms", symbol: "Al" },
      { id: "oop", name: "Object-Oriented Programming", symbol: "Oo" },
      { id: "problem-solving", name: "Problem Solving", symbol: "Ps" },
      { id: "responsive", name: "Responsive Web Design", symbol: "Rw" },
    ],
  },
];

export const SKILLS: (Skill & { n: number })[] = SKILL_GROUPS.flatMap((g) =>
  g.skills.map((s) => ({ ...s, family: g.family })),
).map((s, i) => ({ ...s, n: i + 1 }));

/* ---------------------------------------------------------------- projects */

export interface Project {
  id: string;
  /** shown on the home page "Featured work" gallery (keep this to 3) */
  featured?: boolean;
  /** optional year label shown on the all-projects page, e.g. "2025" */
  year?: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: { label: string; id: string }[];
  github?: { label: string; href: string }[];
  live?: string;
  /** illustrative CSS UI used by the featured gallery; omit for archive-only projects */
  mock?: "aspire" | "agri" | "savorly";
}

export const PROJECTS: Project[] = [
  {
    id: "aspire",
    featured: true,
    title: "Aspire Internship",
    kicker: "Official Internship Program Website",
    description:
      "Led frontend development using Next.js, React, and Tailwind CSS, handling UI architecture, feature implementation, and integration with Django backend APIs. Led a 5-member team to design and launch the official platform.",
    features: [
      "Led a 5-member team",
      "UI architecture",
      "Feature implementation",
      "Django backend API integration",
      "Scope & stakeholder requirements",
      "Cross-functional collaboration",
    ],
    tech: [
      { label: "Next.js", id: "nextjs" },
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "EmailJS", id: "emailjs" },
    ],
    live: "https://aspireinternship.thenexgenix.com/",
    mock: "aspire",
  },
  {
    id: "agri-shield",
    featured: true,
    title: "Agri-Shield",
    kicker: "Smart Farming Platform",
    description:
      "A full-stack smart farming platform built to assist agricultural decision-making using real-time information and user-centric analytics. Delivered as a functional prototype within a tight deadline.",
    features: [
      "Weather information",
      "Crop tracking",
      "Firebase authentication",
      "User-centric analytics",
      "Real-time information",
      "Teamwork under pressure",
    ],
    tech: [
      { label: "Next.js", id: "nextjs" },
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "Node.js", id: "nodejs" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
      { label: "Firebase Authentication", id: "firebase" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/Disa44ay/Agri-shield" }],
    live: "https://agri-shield-xi.vercel.app/",
    mock: "agri",
  },
  {
    id: "savorly",
    featured: true,
    title: "Savorly",
    kicker: "MERN Stack Recipe Web App",
    description:
      "A full-stack recipe-sharing platform using React, Express.js, MongoDB, and Firebase, enabling users to view, add, edit, and manage recipes.",
    features: [
      "View, add & edit recipes",
      "Manage your recipes",
      "Authentication",
      "Personalized dashboards",
      "Filtering",
      "Liking",
      "Responsive design",
    ],
    tech: [
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "React Router", id: "reactrouter" },
      { label: "Firebase", id: "firebase" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
      { label: "Vite", id: "vite" },
      { label: "Axios", id: "axios" },
    ],
    github: [
      { label: "Client on GitHub", href: "https://github.com/faisalahmed3/savorly-client" },
      { label: "Server on GitHub", href: "https://github.com/faisalahmed3/savorly-server" },
    ],
    live: "https://savorly-faisal-ahmed.netlify.app/",
    mock: "savorly",
  },

    {
    id: "torkbiz",
    title: "TorkBiz",
    kicker: "Business & Trading Website Template",
    description:
      "A modern business and trading website template built during my Internship at NexGenix in collaboration with Tork Company. I led the team and implemented multiple pages, core features, theming, and reusable components with Next.js, Bootstrap 5, SASS, and animations.",
    features: [],
    tech: [
      { label: "Next.js", id: "nextjs" },
      { label: "Bootstrap 5", id: "bootstrap" },
      { label: "SASS", id: "sass" },
      { label: "AOS", id: "aos" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/thenexgenix/Torkbiz-bootstrap" }],
    live: "https://torkbiz-bootstrap.vercel.app/",
  },
  {
    id: "recipehub",
    title: "RecipeHub",
    kicker: "Enhanced Version of Savorly",
    description:
      "RecipeHub is the enhanced evolution of my Savorly recipe management platform, redesigned with a premium dark-themed interface and improved user experience. The platform allows users to explore recipes, create and manage their own recipes, update or delete them, and interact through a like system. It includes secure authentication, user-specific dashboards, responsive design, and scalable RESTful APIs powered by MongoDB.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "DaisyUI", id: "daisyui" },
      { label: "Firebase", id: "firebase" },
      { label: "Node.js", id: "nodejs" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
    ],
    github: [
      { label: "Client on GitHub", href: "https://github.com/faisalahmed3/recipehub" },
      { label: "Server on GitHub", href: "https://github.com/faisalahmed3/savorly-server" },
    ],
    live: "https://recipehub-inspiration.vercel.app/",
  },
  {
    id: "e-tutor",
    title: "E-Tutor",
    kicker: "Full-Stack E-Learning Platform",
    description:
      "A large-scale multi-page e-learning platform developed as part of my Internship at NexGenix, where I also served as the Team Lead. The system features student and instructor dashboards, course management, checkout flow, messaging, and structured routing using Next.js App Router. I led the project architecture, folder structure design, and frontend implementation while collaborating on backend development using Node.js, Express, and MongoDB.",
    features: [],
    tech: [
      { label: "Next.js", id: "nextjs" },
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "Node.js", id: "nodejs" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
      { label: "JavaScript", id: "javascript" },
      { label: "Figma", id: "figma" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/thenexgenix/e-tutor" }],
    live: "https://etutor-navy.vercel.app/",
  },
  {
    id: "tech-store",
    title: "Tech-Store",
    kicker: "Full-Stack E-Commerce Platform",
    description:
      "A full-stack e-commerce application built with React and Django. This was a team-driven project where I designed the complete project architecture, structured both frontend and backend workflows, and guided the team through implementation, API design, and integration to deliver a scalable, production-ready system.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "TypeScript", id: "typescript" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "Vite", id: "vite" },
      { label: "Django", id: "django" },
      { label: "REST API", id: "rest" },
      { label: "SQLite", id: "sqlite" },
    ],
    live: "https://tech-store.thenexgenix.com/",
  },
  {
    id: "aspire-to-innovate",
    title: "Aspire to Innovate",
    kicker: "Technology & Leadership Webinar",
    description:
      "A technology-focused webinar where I spoke on MERN stack development and built the official webinar website.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Vite", id: "vite" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "DaisyUI", id: "daisyui" },
    ],
    live: "https://aspire-to-innovate-webinar.thenexgenix.com/",
  },
  {
    id: "minoxacare",
    title: "MinoxaCare",
    kicker: "Minoxidil Product Landing & Order System",
    description:
      "A high-conversion single-page product landing and ordering application for Minoxidil hair regrowth treatment, designed for Bangladeshi users. The platform educates users, builds trust, and enables Cash on Delivery orders with real-time price calculation and EmailJS-based order notifications.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Vite", id: "vite" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "React Router", id: "reactrouter" },
      { label: "EmailJS", id: "emailjs" },
      { label: "SweetAlert2", id: "sweetalert2" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/faisalahmed3/minoxacare" }],
    live: "https://minoxacare.vercel.app",
  },
  {
    id: "connectcare",
    title: "ConnectCare",
    kicker: "Doctor Appointment Booking Platform",
    description:
      "A full-stack doctor appointment booking platform that allows users to browse doctors, view detailed profiles, and securely book and manage appointments using Firebase authentication and a RESTful backend.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Vite", id: "vite" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "DaisyUI", id: "daisyui" },
      { label: "Firebase", id: "firebase" },
      { label: "Node.js", id: "nodejs" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/faisalahmed3/connect-care" }],
    live: "https://connect-care-web.netlify.app/",
  },
  {
    id: "investmate",
    title: "InvestMate",
    kicker: "Investment Management Frontend Platform",
    description:
      "A team-built investment management platform focused on clean UI and user-friendly financial workflows. I led the frontend development by designing the project structure, defining component architecture, and guiding the team through implementation, best practices, and feature integration using Next.js and Tailwind CSS.",
    features: [],
    tech: [
      { label: "Next.js", id: "nextjs" },
      { label: "React", id: "react" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "SweetAlert2", id: "sweetalert2" },
      { label: "React Icons", id: "reacticons" },
    ],
    live: "https://investmate-nextjs.vercel.app/",
  },
  {
    id: "lecturelab",
    title: "LectureLab",
    kicker: "Learning Platform",
    description:
      "Role-based learning platform for students and instructors with resource sharing and class management.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "JWT", id: "jwt" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
    ],
    github: [
      { label: "Client on GitHub", href: "https://github.com/faisalahmed3/LectureLab-Client" },
      { label: "Server on GitHub", href: "https://github.com/faisalahmed3/LectureLab-Server" },
    ],
    live: "https://lecturelab-faisal-ahmed.netlify.app/",
  },
  {
    id: "powerplay",
    title: "PowerPlay",
    kicker: "Athletic Event Platform",
    description:
      "A platform to book, manage, and create athletic events with secure authentication and dashboards.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Firebase", id: "firebase" },
      { label: "MongoDB", id: "mongodb" },
      { label: "Express.js", id: "express" },
    ],
    github: [
      { label: "Client on GitHub", href: "https://github.com/faisalahmed3/powerplay-client" },
      { label: "Server on GitHub", href: "https://github.com/faisalahmed3/powerplay-server" },
    ],
    live: "https://powerplay-faisal-ahmed.netlify.app/",
  },
  {
    id: "flower-mart",
    title: "Flower Mart",
    kicker: "Full-Stack Flower Shop Platform",
    description:
      "A full-stack flower shop application featuring live product data, API-powered cart functionality, and a clean, responsive user interface. I worked as the Project Coordinator, overseeing frontend–backend integration, API flow, and overall project execution.",
    features: [],
    tech: [
      { label: "React", id: "react" },
      { label: "Vite", id: "vite" },
      { label: "Tailwind CSS", id: "tailwind" },
      { label: "Node.js", id: "nodejs" },
      { label: "Express.js", id: "express" },
      { label: "MongoDB", id: "mongodb" },
    ],
    github: [{ label: "View on GitHub", href: "https://github.com/faisalahmed3/flower-mart" }],
    live: "https://flower-mart.netlify.app",
  },
];

/** The projects highlighted on the home page (those with `featured: true`). */
export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

/* ---------------------------------------------------------- certifications */

export const CERTIFICATIONS = [
  {
    id: "aspire-internship",
    title: "Aspire Internship Program",
    issuer: "IT Business Incubator (ITBI), CUET",
    href: "https://drive.google.com/file/d/1ImfWmd2oqZNXbWG4VWhtdGeqTXMidS1_/view?usp=sharing",
  },
  {
    id: "aspire-leaders",
    title: "Aspire Leaders Program — Graduate",
    issuer: "Aspire Institute (Harvard-founded) · Aug 2025",
    href: "https://drive.google.com/file/d/1GT8spxcfaff8JTetez4ho-8aHlbZxKIH/view?usp=sharing",
  },
  {
    id: "full-stack",
    title: "Full Stack Development Certificate",
    issuer: "Programming Hero",
    href: "https://drive.google.com/file/d/1PJmTtRf8jKcA59KzlGwdKYxiAAMk2mYI/view?usp=sharing",
  },
  {
    id: "intern-of-month",
    title: "Intern of the Month — December 2025",
    issuer: "Aspire Internship Program",
    href: "https://drive.google.com/file/d/1VCE4DeOgQzeeqTvSt1A57bA4WkdLra7Y/view?usp=sharing",
  },
  {
    id: "deans-list",
    title: "Dean's List Recognition — Summer 2024",
    issuer: "East Delta University · 3.50+ GPA",
    href: "https://drive.google.com/file/d/1x8ux5NWmH4BYO1-sSo6BRHyO8JBDupXa/view?usp=sharing",
  },
];

/* --------------------------------------------------- education + experience */

export interface Stop {
  id: string;
  year: string;
  kind: "Education" | "Experience" | "Community";
  title: string;
  place: string;
  detail: string;
}

export const EXPERIENCE: Stop[] = [
  {
    id: "ssc",
    year: "2017 – 2019",
    kind: "Education",
    title: "Secondary School Certificate (SSC) — Science",
    place: "Chandgoan N. M. C Model High School",
    detail: "GPA 4.11 out of 5.00.",
  },
  {
    id: "hsc",
    year: "2019 – 2021",
    kind: "Education",
    title: "Higher Secondary School Certificate (HSC)",
    place: "Omargani M. E. S College, Chittagong",
    detail: "GPA 4.17 out of 5.00.",
  },
  {
    id: "bsc",
    year: "2022 – 2026",
    kind: "Education",
    title: "BSc in Computer Science and Engineering",
    place: "East Delta University",
    detail:
      "CGPA 3.04 out of 4.00.\nDean's List Recognition (Summer 2024) — achieved 3.50+ GPA for outstanding academic performance.",
  },
  {
    id: "edu-day",
    year: "Feb 2025",
    kind: "Community",
    title: "Volunteer — EDU Engineering Day",
    place: "East Delta University",
    detail:
      "Supported event coordination, participant management, and logistics for competitions and technical sessions.",
  },
  {
    id: "pusab",
    year: "2025",
    kind: "Community",
    title: "Central Member",
    place: "Private University Student Alliance of Bangladesh (PUSAB)",
    detail:
      "Advocating for student rights and higher education development; helped organize Private University Resistance Day 2025 and National Debate Competition 2025.",
  },
  {
    id: "nexgenix",
    year: "Oct 2025 – Feb 2026",
    kind: "Experience",
    title: "MERN Stack Developer — Internship",
    place: "NexGenix, IT Business Incubator, CUET",
    detail:
      "Promoted to Co-Lead of the Development Team within the first month. Led and contributed to 10+ production-ready full-stack projects using the MERN stack and Next.js. Delivered a webinar on MERN stack development; Intern of the Month, December 2025.",
  },
  {
    id: "election",
    year: "2026",
    kind: "Community",
    title: "Election Observer",
    place: "Bangladesh Election Commission — 13th Parliamentary Election & Referendum 2026",
    detail:
      "Monitored polling activities to ensure transparency, fairness, and compliance with election regulations.",
  },
];

export const EDUCATION = EXPERIENCE.filter((s) => s.kind === "Education");

/* ------------------------------------------------------------ achievements */

export interface Achievement {
  id: string;
  label: string;
  caption: string;
  detail: string;
  value: number;
  decimals?: number;
  suffix?: string;
  logo: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "projects",
    label: "Production-ready projects",
    caption: "MERN stack and Next.js",
    detail: "NexGenix · Oct 2025 – Feb 2026",
    value: 10,
    suffix: "+",
    logo: "mongodb",
  },
  {
    id: "team",
    label: "Team members led",
    caption: "Aspire Internship website",
    detail: "Designed and launched the official platform",
    value: 30,
    logo: "nextjs",
  },
  {
    id: "deans",
    label: "Dean's List",
    caption: "Summer 2024 · GPA",
    detail: "East Delta University",
    value: 3.5,
    decimals: 2,
    suffix: "+",
    logo: "cap",
  },
  {
    id: "colead",
    label: "Month to Co-Lead",
    caption: "Promoted within the first month",
    detail: "Also Intern of the Month, Dec 2025",
    value: 1,
    logo: "medal",
  },
  {
    id: "ssc",
    label: "SSC GPA",
    caption: "Out of 5.00 · Science",
    detail: "Chandgoan N. M. C Model High School",
    value: 4.11,
    decimals: 2,
    logo: "cap",
  },
  {
    id: "hsc",
    label: "HSC GPA",
    caption: "Out of 5.00 · Science",
    detail: "Omargani M. E. S College",
    value: 4.17,
    decimals: 2,
    logo: "cap",
  },
  {
    id: "BSc",
    label: "CGPA",
    caption: "Out of 4.00 · BSc in CSE",
    detail: "East Delta University",
    value: 3.04,
    decimals: 2,
    logo: "cap",
  },
];