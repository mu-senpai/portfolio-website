import type { NavItem, Qualification, WorkExperience } from "@/types";

// ─────────────────────────────────────────────────────────────
// Navigation Items
// ─────────────────────────────────────────────────────────────

/** Navigation items used in Navbar and Footer */
export const NAV_ITEMS: NavItem[] = [
  { label: "About Me", key: "AboutMe" },
  { label: "Education", key: "Education" },
  { label: "Experience", key: "Experience" },
  { label: "Skills", key: "Skills" },
  { label: "Projects", key: "Projects" },
  { label: "Contact", key: "Contact" },
] as const;

// ─────────────────────────────────────────────────────────────
// Education Data
// ─────────────────────────────────────────────────────────────

/** Qualifications displayed on the Education section */
export const QUALIFICATIONS: Qualification[] = [
  {
    degree: "Bachelor's in Computer Science & Engineering",
    university: "Kalinga Institute of Industrial Technology",
    duration: "2021-2025",
    description:
      "Covered topics like programming languages (such as C, C++, Java), object-oriented programming, algorithms, data structures, computer networks, operating systems, computer architectures, database management, software engineering, artificial intelligence, web development, and cloud computing.",
    type: "Bachelor's Degree",
  },
  {
    degree: "Higher Secondary Certificate",
    university: "Dhaka Imperial College",
    duration: "2019-2020",
    description:
      "Covered topics like physics, chemistry, biology, mathematics, including fundamental concepts in physics, chemical reactions, organic chemistry, human physiology, cell biology, and algebra, calculus, and geometry. Emphasized laboratory skills, scientific research methodologies, and environmental science, preparing students for higher education in science and technology fields.",
    type: "High School",
  },
];

// ─────────────────────────────────────────────────────────────
// Experience Data
// ─────────────────────────────────────────────────────────────

/** Professional experiences displayed on the Experience section */
export const EXPERIENCES: WorkExperience[] = [
  {
    role: "Frontend Developer",
    company: "Webtal Pro",
    duration: "Oct 2025 - Present",
    description:
      "Worked as a contractual frontend developer on a client-facing educational consultancy platform using Next.js, TypeScript, and Redux Toolkit.",
    achievements: [
      "Contributed extensively to building role-based dashboards, CMS features, and dynamic UI components",
      "Actively contributed to multiple ongoing projects, collaborating closely with backend and UI/UX teams",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Socket.io",
      "GSAP",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "SM Technology",
    duration: "Jun 2025 - Sep 2025",
    description:
      "Fully engineered the frontend of three production-level projects using Next.js, TypeScript, Redux Toolkit and RTK Query.",
    achievements: [
      "Fully developed the frontend of three production-level projects using Next.js, TypeScript, Redux Toolkit",
      "Actively contributed to multiple ongoing projects, collaborating closely with backend and UI/UX teams",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Ant Design",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// Social Links
// ─────────────────────────────────────────────────────────────

/** Social link data without icons (icons are attached in components) */
export const SOCIAL_URLS = {
  github: "https://github.com/mu-senpai",
  linkedin: "https://www.linkedin.com/in/mu-senpai/",
  facebook: "https://www.facebook.com/muhitsenpai/",
  instagram: "https://www.instagram.com/mu__senpai/",
} as const;

// ─────────────────────────────────────────────────────────────
// Preloader
// ─────────────────────────────────────────────────────────────

/** Terminal commands displayed during the preloader animation */
export interface PreloaderCommand {
  text: string;
  duration: number;
}

export const PRELOADER_COMMANDS: PreloaderCommand[] = [
  { text: "Initializing development environment...", duration: 800 },
  { text: "Loading React components...", duration: 900 },
  { text: "Establishing server connection...", duration: 850 },
  { text: "Compiling assets and dependencies...", duration: 900 },
  { text: "Muhit's Portfolio is ready! Welcome 👋", duration: 1000 },
];
