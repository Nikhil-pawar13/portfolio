"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Award, Compass, BookOpen, Code2, Layers, Cpu, Sparkles } from "lucide-react";

export const EducationSkillsSection: React.FC = () => {
  const { education, personal } = portfolioData;

  const disciplines = [
    {
      category: "Core Engineering & Languages",
      description: "Foundational computer science, data structures, and typed languages",
      skills: [
        { name: "Java", level: "Core Architecture" },
        { name: "TypeScript", level: "Type Systems" },
        { name: "JavaScript (ESNext)", level: "Modern Runtime" },
        { name: "C++ / C", level: "Systems Fundamentals" },
        { name: "Data Structures & Algorithms", level: "Algorithmic Logic" },
      ],
    },
    {
      category: "Modern Web & Interface Systems",
      description: "High-performance reactive frontends, rendering engines, and styling architecture",
      skills: [
        { name: "Next.js 16 (App Router)", level: "Production Framework" },
        { name: "React 19", level: "Component Topology" },
        { name: "Tailwind CSS", level: "Utility-First Design" },
        { name: "Node.js", level: "Runtime Services" },
        { name: "HTML5 Semantic Architecture", level: "Standards & A11y" },
      ],
    },
    {
      category: "Specialized Libraries & Tooling",
      description: "Graph visualization, digital audio synthesis, and developer workflow",
      skills: [
        { name: "Cytoscape.js", level: "Graph Network Traversal" },
        { name: "Web Audio API", level: "Real-time FFT Analysis" },
        { name: "Chrome Extension API", level: "Manifest V3 Local Telemetry" },
        { name: "Git & Version Control", level: "Collaborative Branching" },
        { name: "Linux CLI & Tooling", level: "POSIX Shell Workflow" },
      ],
    },
  ];

  const curiosities = [
    {
      index: "01",
      title: "Software Architecture",
      desc: "Structuring clean boundaries, modular component hierarchies, and predictable unidirectional data flows.",
    },
    {
      index: "02",
      title: "Knowledge Graphs & Interconnection",
      desc: "Exploring how graph theory and visual networks allow nonlinear discovery of interconnected thoughts.",
    },
    {
      index: "03",
      title: "Local-First Computing",
      desc: "Prioritizing client autonomy, offline resilience, and private zero-leakage browser telemetry.",
    },
    {
      index: "04",
      title: "Digital Audio & Interface Acoustics",
      desc: "Transforming raw mathematical frequencies into tactile, responsive visual audio experiences.",
    },
    {
      index: "05",
      title: "Editorial Design & Typography",
      desc: "Studying classical typography, editorial pacing, and architectural proportion applied to modern digital interfaces.",
    },
  ];

  return (
    <section id="about" className="relative py-28 lg:py-36 px-4 sm:px-8 lg:px-12 bg-[#0B0B0A] border-t border-white/10 overflow-hidden">
      {/* Renaissance Subtle Geometry Background */}
      <div className="absolute top-12 right-0 w-[500px] h-[500px] bg-[#C3A77D]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[450px] h-[450px] bg-[#8C2634]/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-24">
        {/* Chapter Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center space-x-3 text-[#C3A77D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
            <span className="text-xs font-sans tracking-[0.25em] font-medium uppercase text-[#C3A77D]">
              CHAPTER 02 &bull; THE PERSON
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl text-[#F1EEE8] tracking-tight font-extrabold uppercase leading-[0.95]">
            ENGINEERING ROOTED <br />
            <span className="font-serif italic font-normal text-[#C3A77D] lowercase tracking-normal">
              in curiosity &amp; craft
            </span>
          </h2>

          <p className="font-sans text-lg sm:text-xl text-[#B6B0A7] leading-relaxed pt-2 font-light">
            I am a Computer Science undergraduate at Oriental University, Indore, working at the threshold where
            rigorous software engineering meets creative imagination. Rather than treating code as merely an execution
            mechanism, I approach software as an architectural medium—one capable of giving tactile form to complex ideas.
          </p>
        </div>

        {/* Narrative & Intellectual Curiosities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Curated Interests */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <span className="text-xs font-sans font-medium tracking-[0.2em] text-[#C3A77D] uppercase flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#C3A77D]" />
                INTELLECTUAL HORIZONS
              </span>
              <span className="text-[11px] font-sans text-[#7A756F] uppercase">AREAS OF INQUIRY</span>
            </div>

            <div className="space-y-4">
              {curiosities.map((item) => (
                <div
                  key={item.index}
                  className="p-5 rounded-sm bg-[#141310] border border-white/10 hover:border-[#C3A77D]/40 transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4">
                    <span className="font-serif italic text-lg text-[#C3A77D] font-medium group-hover:text-[#F1EEE8] transition-colors">
                      {item.index}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-sans text-sm font-semibold text-[#F1EEE8] tracking-wide">
                        {item.title}
                      </h4>
                      <p className="font-sans text-xs text-[#B6B0A7] leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Academic Formation & Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            {/* Academic Formation Card */}
            <div className="p-8 sm:p-10 rounded-sm bg-[#141310] border border-white/15 relative overflow-hidden group hover:border-[#C3A77D]/50 transition-colors shadow-xl">
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C3A77D]/15 to-transparent pointer-events-none" />

              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-2.5 text-[#C3A77D]">
                    <GraduationCap className="w-5 h-5" />
                    <span className="text-xs font-sans tracking-[0.2em] font-medium uppercase text-[#C3A77D]">
                      ACADEMIC FORMATION
                    </span>
                  </div>
                  <span className="text-xs font-sans text-[#B6B0A7] px-3 py-1 rounded-full border border-white/10 bg-[#0B0B0A]">
                    {education.graduationYear} Expectation
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#F1EEE8] font-bold tracking-tight">
                    {education.degree}
                  </h3>
                  <p className="font-serif italic text-lg sm:text-xl text-[#C3A77D]">
                    {education.institution}
                  </p>
                  <p className="font-sans text-xs text-[#7A756F] uppercase tracking-wider">
                    {education.location} &bull; Enrolled 2023 &mdash; Present
                  </p>
                </div>

                <p className="font-sans text-sm text-[#B6B0A7] leading-relaxed font-light">
                  Pursuing deep technical grounding across algorithmic computational foundations, object-oriented systems design,
                  database management, and operating system principles, balanced alongside self-directed engineering of creative web applications.
                </p>

                {/* Academic Metrics Row */}
                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded bg-[#0B0B0A] border border-white/10 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#181613] border border-[#C3A77D]/30 flex items-center justify-center text-[#C3A77D]">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-sans uppercase tracking-wider text-[#7A756F]">
                        Academic Metric
                      </div>
                      <div className="font-sans font-bold text-base text-[#F1EEE8]">
                        {education.cgpa} <span className="text-xs text-[#B6B0A7] font-normal">/ 10.0 CGPA</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded bg-[#0B0B0A] border border-white/10 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#181613] border border-[#C3A77D]/30 flex items-center justify-center text-[#C3A77D]">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-sans uppercase tracking-wider text-[#7A756F]">
                        Core Coursework
                      </div>
                      <div className="font-sans text-xs text-[#F1EEE8] leading-tight">
                        DSA &bull; OOP &bull; DBMS &bull; Networks
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative Engineering Manifesto Snippet */}
            <div className="p-6 sm:p-7 rounded-sm bg-gradient-to-r from-[#141310] via-[#1a1413] to-[#141310] border border-[#8C2634]/30 relative overflow-hidden">
              <div className="flex items-start space-x-4">
                <span className="p-2 rounded bg-[#8C2634]/20 border border-[#8C2634]/40 text-[#C3A77D]">
                  <Sparkles className="w-4 h-4 text-[#C3A77D]" />
                </span>
                <div className="space-y-1">
                  <h4 className="font-sans text-xs font-bold tracking-[0.15em] text-[#C3A77D] uppercase">
                    THE FUSION PRINCIPLE
                  </h4>
                  <p className="font-serif italic text-base sm:text-lg text-[#F1EEE8] leading-snug">
                    &ldquo;Code gives structure to logic; design gives structure to emotion. True mastery lives where both become indistinguishable.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Disciplines & Applied Stack */}
        <div className="space-y-8 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-sans tracking-[0.2em] font-medium text-[#C3A77D] uppercase flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#C3A77D]" />
                APPLIED DISCIPLINES &amp; COMPETENCIES
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#F1EEE8] font-bold uppercase tracking-tight">
                PRODUCTION CRAFT
              </h3>
            </div>
            <span className="text-xs font-sans text-[#7A756F] uppercase tracking-wider">
              VERIFIED WORKING PROFICIENCY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {disciplines.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-sm bg-[#141310] border border-white/10 hover:border-[#C3A77D]/40 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2">
                  <h4 className="font-sans text-sm font-bold text-[#F1EEE8] tracking-wider uppercase flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
                    {group.category}
                  </h4>
                  <p className="font-sans text-xs text-[#7A756F] leading-relaxed font-light">
                    {group.description}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/5">
                  {group.skills.map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center justify-between text-xs py-1 px-2.5 rounded bg-[#0B0B0A] border border-white/5 group hover:border-[#C3A77D]/30 transition-colors"
                    >
                      <span className="font-sans font-medium text-[#F1EEE8]">
                        {s.name}
                      </span>
                      <span className="font-sans text-[10px] text-[#7A756F] group-hover:text-[#C3A77D] transition-colors">
                        {s.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
