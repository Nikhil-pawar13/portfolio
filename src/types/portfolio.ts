export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  technologies: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  previewType: "museum" | "studyos" | "tracker" | "moss";
  featured?: boolean;
  curatorialNote?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  cgpa: string;
  status: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  category: "core" | "framework" | "tool" | "soft";
}

export interface ProcessStep {
  step: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  focusArea: string;
}

export interface ContactChannel {
  id: "email" | "github" | "linkedin" | "location";
  label: string;
  value: string;
  href?: string;
  isAvailable: boolean;
}

export interface PortfolioData {
  brand: string;
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    role: string;
    tagline: string;
    intro: string;
    aboutStatement: string;
    interests: string[];
    statement: string;
    location: string;
    status: string;
  };
  chapters: {
    id: string;
    num: string;
    label: string;
    href: string;
  }[];
  heroStats: {
    eyebrow: string;
    quote: string;
    projectAssociation: string;
    metrics: { label: string; value: string }[];
  };
  projects: Project[];
  education: EducationItem;
  skills: SkillItem[];
  projectTechnologies: SkillItem[];
  process: ProcessStep[];
  contact: {
    heading: string;
    subheading: string;
    channels: ContactChannel[];
  };
  footer: {
    copyright: string;
    note: string;
  };
}
