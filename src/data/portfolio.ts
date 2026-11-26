import { PortfolioData } from "@/types/portfolio";
import { projectsData } from "@/data/projects";

export const portfolioData: PortfolioData = {
  personal: {
    name: "Nikhil Pawar",
    firstName: "Nikhil",
    lastName: "Pawar",
    availabilityStatus: "Open to Software Engineering Internships",
    heroRoleLine: "Full-Stack Developer building fast, practical web apps.",
    heroSubtitle:
      "Computer Science undergraduate (2027) focused on Next.js, TypeScript, full-stack web applications, and local-first browser tools.",
    bio: "I am a Computer Science & Engineering undergraduate focused on building practical, reliable web software from database schema to user interface. I enjoy solving real workflow bottlenecks—from academic planning platforms to browser-level utilities—and am actively seeking Software Engineering Internship opportunities where I can learn fast and ship production code.",
    location: "Indore, India",
    timezoneNote: "Indore, India (IST / UTC+5:30)",
    shortAvailability: "Open to Internships",
    resumeUrl: "/resume.pdf",
  },

  navLinks: [
    { id: "projects", num: "01", label: "PROJECTS", href: "#projects" },
    { id: "about", num: "02", label: "ABOUT", href: "#about" },
    { id: "contact", num: "03", label: "CONTACT", href: "#contact" },
  ],

  projects: projectsData,

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Oriental University, Indore",
    location: "Indore, India",
    period: "2023–2027",
    cgpa: "7.8 / 10",
  },

  skillGroups: [
    {
      id: "languages-core",
      title: "Languages & Core CS",
      description: "Programming foundations, problem solving, and relational database design.",
      items: [
        "TypeScript",
        "JavaScript",
        "Python",
        "Java",
        "C++",
        "Data Structures & Algorithms",
        "DBMS & SQL",
      ],
    },
    {
      id: "frontend-frameworks",
      title: "Frontend & Frameworks",
      description: "Component architecture, responsive UI systems, and browser media APIs.",
      items: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "Web Audio API",
      ],
    },
    {
      id: "backend-tools",
      title: "Backend, Data & Tools",
      description: "Data persistence, version control, deployment workflows, and browser tooling.",
      items: [
        "Prisma",
        "PostgreSQL",
        "Git & GitHub",
        "Linux",
        "Vercel",
        "Chrome Extension API",
      ],
    },
  ],

  contact: {
    eyebrow: "Contact",
    heading: "Get in Touch",
    subheading:
      "Currently looking for Software Engineering Internships and backend or full-stack roles. Send a message below or reach out directly via email.",
    email: "nikhilpawar.sw@gmail.com",
    githubUrl: "https://github.com/Nikhil-pawar13",
    githubDisplay: "github.com/Nikhil-pawar13",
    linkedinUrl: "https://www.linkedin.com/in/nikhil-pawar-265671224",
    linkedinDisplay: "linkedin.com/in/nikhil-pawar-265671224",
    resumeUrl: "/resume.pdf",
  },
};
