import { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: "studyos",
    number: "01",
    title: "StudyOS",
    category: "Full-Stack Web Application",
    description:
      "Full-stack academic planner and focus workspace with course tracking, task timelines, and persistent database storage.",
    bullets: [
      "Designed relational schemas and migrations using Prisma ORM + Neon PostgreSQL for subjects, topics, and session history.",
      "Built responsive Server Component dashboards and server-action workflows for scheduled focus sessions and mastery tracking.",
    ],
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    image: "/images/studyos.png",
    imageAlt:
      "StudyOS dashboard showing study planner sidebar, active focus session card, and subject overview",
    liveUrl: "https://studyos-mauve.vercel.app/",
    githubUrl: "https://github.com/Nikhil-pawar13",
  },
  {
    id: "moss",
    number: "02",
    title: "Moss",
    category: "Web Audio Application",
    description:
      "Web-based music player featuring queue management, playback controls, and real-time audio frequency visualization via the Web Audio API.",
    bullets: [
      "Built real-time frequency analysis and audio transport state using the Web Audio API and AnalyserNode.",
      "Implemented queue management, seamless track switching, and responsive playback controls.",
    ],
    technologies: ["React", "TypeScript", "Web Audio API", "Tailwind CSS"],
    image: "/images/moss.png",
    imageAlt:
      "Moss web music player interface displaying tracklist, playback transport bar, and ambient layout",
    liveUrl: "https://moss-sage.vercel.app/",
    githubUrl: "https://github.com/Nikhil-pawar13",
  },
  {
    id: "infinite-museum",
    number: "03",
    title: "The Infinite Museum",
    category: "Interactive Graph Archive",
    description:
      "Interactive graph-based digital archive connecting 52 exhibits across 112 graph relationships using Cytoscape.js for custom node traversal and exploration.",
    bullets: [
      "Modeled 52 curated exhibits across 112 directional relationships using Cytoscape.js interactive graph layouts.",
      "Built multi-pathway navigation for exploring node neighborhoods, exhibit details, and visual connections.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cytoscape.js"],
    image: "/images/infinite-museum.png",
    imageAlt:
      "The Infinite Museum archive page presenting three entry pathways across exhibits and graph map",
    liveUrl: "https://theinfinitemuseum.vercel.app/",
    githubUrl: "https://github.com/Nikhil-pawar13",
  },
  {
    id: "tabpulse",
    number: "04",
    title: "TabPulse",
    category: "Chrome Extension (Manifest V3)",
    description:
      "Privacy-first browser extension that tracks active tab time locally with zero external servers or telemetry.",
    bullets: [
      "Tracked active tab dwell time per domain using Chrome Tabs and Alarms APIs under Manifest V3.",
      "Persisted daily domain breakdowns strictly in chrome.storage.local with zero external servers or telemetry.",
    ],
    technologies: ["Chrome Extension API", "JavaScript", "Local Storage", "HTML/CSS"],
    image: "/images/tabpulse.png",
    imageAlt:
      "TabPulse Chrome extension popup tracking local browsing hours per domain",
    liveUrl: undefined,
    githubUrl: "https://github.com/Nikhil-pawar13",
  },
];
