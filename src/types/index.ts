import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";

// ─────────────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────────────

/** Section keys used for scroll navigation across the portfolio */
export type SectionKey =
  | "AboutMe"
  | "Education"
  | "Experience"
  | "Skills"
  | "Projects"
  | "Contact";

/** Single navigation item rendered in Navbar / Footer */
export interface NavItem {
  label: string;
  key: SectionKey;
}

// ─────────────────────────────────────────────────────────────
// Social Links
// ─────────────────────────────────────────────────────────────

/** Social media link with an icon component */
export interface SocialLink {
  icon: IconType;
  url: string;
  label: string;
}

// ─────────────────────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────────────────────

/** Admin credentials displayed on project-detail pages */
export interface AdminCredentials {
  email: string;
  password: string;
}

/** Represents a single portfolio project */
export interface Project {
  id: string;
  images: string[];
  title: string;
  badge: string;
  description: string;
  allTechnologies: string[];
  keyTechnologies: string[];
  admin?: AdminCredentials;
  keyFeatures: string[];
  githubLink: string;
  liveLink: string;
  detailsLink: string;
  challenges: string[];
  futurePlans: string[];
}

// ─────────────────────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────────────────────

/** A single skill with its display logo */
export interface Skill {
  name: string;
  logo: StaticImageData;
}

/** A category of skills (e.g., "Frontend Development") */
export interface SkillCategory {
  title: string;
  skills: Skill[];
}

// ─────────────────────────────────────────────────────────────
// Education
// ─────────────────────────────────────────────────────────────

/** Education qualification entry */
export interface Qualification {
  degree: string;
  university: string;
  duration: string;
  description: string;
  type: string;
}

// ─────────────────────────────────────────────────────────────
// Experience
// ─────────────────────────────────────────────────────────────

/** Professional work experience entry */
export interface WorkExperience {
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

// ─────────────────────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────────────────────

/** Contact form data shape (matches Zod schema) */
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/** Status of the contact form submission */
export type SubmitStatus = "success" | "error" | null;

/** Contact info card shown alongside the form */
export interface ContactInfo {
  icon: React.ReactNode;
  text: string;
  label: string;
}

// ─────────────────────────────────────────────────────────────
// Redux — Navigation Slice
// ─────────────────────────────────────────────────────────────

/** Shape of the navigation slice in the Redux store */
export interface NavigationState {
  /** Target section to scroll to (null when idle) */
  scrollTarget: SectionKey | null;
  /** Whether the navbar is in "scrolled" state (background visible) */
  isScrolled: boolean;
}
