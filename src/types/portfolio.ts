export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  bullets?: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface NavLink {
  id: string;
  num: string;
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    availabilityStatus: string;
    heroRoleLine: string;
    heroSubtitle: string;
    bio: string;
    location: string;
    timezoneNote: string;
    shortAvailability: string;
    resumeUrl: string;
  };
  navLinks: NavLink[];
  projects: ProjectItem[];
  education: EducationItem;
  skillGroups: SkillGroup[];
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    email: string;
    githubUrl: string;
    githubDisplay: string;
    linkedinUrl: string;
    linkedinDisplay: string;
    resumeUrl: string;
  };
}
