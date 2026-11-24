import { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  brand: "FUSION",
  personal: {
    name: "Nikhil Pawar",
    firstName: "Nikhil",
    lastName: "Pawar",
    role: "Computer Science Student & Developer",
    tagline: "Where technology meets imagination.",
    intro:
      "I explore technology, build digital products and experiment at the intersection of engineering and creativity.",
    aboutStatement:
      "I'm a computer science student interested in how technology, design and creativity come together to shape meaningful experiences.",
    interests: [
      "Software Architecture",
      "Interactive Environments",
      "Technology & AI",
      "Generative Audio & Music",
      "Books & Philosophy",
      "Creative Systems",
    ],
    statement:
      "Good technology should not only work. It should feel thoughtful, clear and meaningful.",
    location: "Indore, India",
    status: "Open to Internships & Creative Collaborations",
  },

  chapters: [
    { id: "chapter-00", num: "00", label: "FUSION", href: "#hero" },
    { id: "chapter-01", num: "01", label: "SELECTED WORKS", href: "#works" },
    { id: "chapter-02", num: "02", label: "THE PERSON", href: "#about" },
    { id: "chapter-03", num: "03", label: "METHOD", href: "#method" },
    { id: "chapter-04", num: "04", label: "ETHOS", href: "#philosophy" },
    { id: "chapter-05", num: "05", label: "CONTACT", href: "#contact" },
  ],

  heroStats: {
    eyebrow: "Central Project Focus",
    quote: "Turning ideas into meaningful digital experiences.",
    projectAssociation: "The Infinite Museum",
    metrics: [
      { label: "Active Exhibits", value: "52" },
      { label: "Curated Connections", value: "112" },
      { label: "Collections", value: "8" },
    ],
  },

  projects: [
    {
      id: "infinite-museum",
      number: "01",
      title: "The Infinite Museum",
      subtitle: "An Architectural Exploration of Sound, Thought & Computation",
      category: "Interactive Digital Museum",
      shortDesc:
        "An editorial digital museum exploring Sound, Thought & Computation through interconnected exhibits, collections and guided journeys.",
      fullDesc:
        "An interconnected digital archive and graph network bridging Computer Science, Philosophy, and Music. Designed as a living editorial museum with high-performance graph traversal, custom pathway curation, and contemplative dark environments.",
      curatorialNote:
        "Designed to demonstrate how computation can be experienced as a contemplative medium rather than purely a utilitarian tool.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cytoscape.js"],
      metrics: [
        { label: "Exhibits", value: "52" },
        { label: "Departments", value: "3" },
        { label: "Graph Connections", value: "112" },
        { label: "Guided Journeys", value: "6" },
      ],
      previewType: "museum",
      featured: true,
      liveUrl: undefined,
      githubUrl: undefined,
    },
    {
      id: "studyos",
      number: "02",
      title: "StudyOS",
      subtitle: "Academic Workspace & Cognitive Management Engine",
      category: "Productivity & Academic Management",
      shortDesc:
        "A full-stack productivity and academic management platform structuring deep focus, course timelines, and knowledge retention.",
      fullDesc:
        "Engineered to replace fragmented study tools with a unified cognitive environment. Features scheduled deep work sprints, syllabus milestones, and responsive performance metrics.",
      curatorialNote:
        "Focus on intentional friction-reduction: prioritizing daily focus states over cluttered dashboard widgets.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      metrics: [
        { label: "Focus Engine", value: "Sprint Blocks" },
        { label: "Tracking", value: "Milestones" },
      ],
      previewType: "studyos",
      featured: false,
      liveUrl: undefined,
      githubUrl: undefined,
    },
    {
      id: "website-tracking-extension",
      number: "03",
      title: "Website Tracking Extension",
      subtitle: "Local-First Browser Activity Telemetry",
      category: "Chrome Extension",
      shortDesc:
        "A browser extension focused on website activity tracking with a strict local-storage privacy philosophy.",
      fullDesc:
        "Built on Manifest V3 to track real-time tab activity, domain residency durations, and digital focus rhythms without transmitting telemetry to third-party servers.",
      curatorialNote:
        "Demonstrates architectural restraint: rigorous local privacy combined with elegant micro-analytics.",
      technologies: ["JavaScript", "Chrome Storage API", "HTML5", "CSS3", "Manifest V3"],
      metrics: [
        { label: "Runtime", value: "Manifest V3" },
        { label: "Privacy", value: "100% Local" },
      ],
      previewType: "tracker",
      featured: false,
      liveUrl: undefined,
      githubUrl: undefined,
    },
    {
      id: "moss",
      number: "04",
      title: "Moss",
      subtitle: "Web Audio Player & Minimalist Sound Architecture",
      category: "Web Music Player",
      shortDesc:
        "A refined web-based music player featuring fluid queue management and algorithmic audio visualization.",
      fullDesc:
        "An exploration of digital acoustics and minimal interfaces. Utilizes the Web Audio API for real-time waveform analysis paired with an immersive vinyl-inspired artwork viewport.",
      curatorialNote:
        "Creating tactile warmth in a browser audio interface through fluid transitions and acoustic telemetry.",
      technologies: ["React", "Web Audio API", "Tailwind CSS", "JavaScript"],
      metrics: [
        { label: "Engine", value: "Web Audio API" },
        { label: "Aesthetic", value: "Minimal Hi-Fi" },
      ],
      previewType: "moss",
      featured: false,
      liveUrl: undefined,
      githubUrl: undefined,
    },
  ],

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Oriental University, Indore",
    location: "Indore, Madhya Pradesh, India",
    graduationYear: "2027",
    cgpa: "7.8",
    status: "Currently Pursuing (Expected Graduation: 2027)",
  },

  skills: [
    { name: "Java", level: "Basic", category: "core" },
    { name: "Data Structures & Algorithms", level: "Basic", category: "core" },
    { name: "HTML & Semantic Markup", level: "Proficient", category: "core" },
    { name: "CSS Architecture", level: "Proficient", category: "core" },
    { name: "Git Version Control", level: "Essential", category: "tool" },
    { name: "Linux Environment", level: "CLI & Tooling", category: "tool" },
    { name: "English Communication", level: "Fluent", category: "soft" },
  ],

  projectTechnologies: [
    { name: "Next.js", category: "framework" },
    { name: "React", category: "framework" },
    { name: "TypeScript", category: "core" },
    { name: "Tailwind CSS", category: "framework" },
    { name: "Cytoscape.js", category: "tool" },
  ],

  process: [
    {
      step: "01",
      title: "Discover",
      shortDesc: "Understanding the problem, audience and architectural requirements.",
      detailedDesc:
        "Beginning every system with inquiry: defining technical boundaries, user motivations, and the underlying conceptual challenge before writing code.",
      focusArea: "Problem Discovery & Domain Research",
    },
    {
      step: "02",
      title: "Plan",
      shortDesc: "Structuring the solution and implementation approach.",
      detailedDesc:
        "Mapping component topologies, data flows, state machines, and system interactions to build a foundation that scales with minimal cognitive debt.",
      focusArea: "System Architecture & Data Modeling",
    },
    {
      step: "03",
      title: "Design",
      shortDesc: "Thinking about usability, hierarchy and visual experience.",
      detailedDesc:
        "Crafting interfaces that feel intuitive and engaging: considering spatial hierarchy, micro-interactions, responsive adaptability, and typographic balance.",
      focusArea: "Interface Design & Interaction Flow",
    },
    {
      step: "04",
      title: "Develop",
      shortDesc: "Building functional software and implementing the solution.",
      detailedDesc:
        "Writing modular TypeScript, composing performant components, integrating APIs, and ensuring robust logic throughout the stack.",
      focusArea: "Frontend Engineering & Component Build",
    },
    {
      step: "05",
      title: "Refine",
      shortDesc: "Testing, improving and polishing the result.",
      detailedDesc:
        "Conducting cross-device QA, profiling render performance, testing keyboard accessibility, and polishing every subtle animation.",
      focusArea: "Performance Optimization & Polish",
    },
  ],

  contact: {
    heading: "Let's Create Something Meaningful.",
    subheading:
      "I'm interested in software development opportunities, internships and meaningful collaborations at the intersection of engineering and creative technology.",
    channels: [
      {
        id: "email",
        label: "Email Dispatch",
        value: "nikhil.contact@portfolio.dev",
        href: "mailto:nikhil.contact@portfolio.dev",
        isAvailable: false,
      },
      {
        id: "github",
        label: "GitHub Profile",
        value: "github.com/nikhilpawar",
        href: "https://github.com",
        isAvailable: false,
      },
      {
        id: "linkedin",
        label: "LinkedIn Network",
        value: "linkedin.com/in/nikhilpawar",
        href: "https://linkedin.com",
        isAvailable: false,
      },
      {
        id: "location",
        label: "Current Base",
        value: "Indore, Madhya Pradesh, India",
        isAvailable: true,
      },
    ],
  },

  footer: {
    copyright: "Nikhil Pawar",
    note: "Crafted with curiosity and engineering care",
  },
};
