"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Project } from "@/types/portfolio";
import { ArrowUpRight, Compass, Disc3, Timer, Layers, ExternalLink } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { projects } = portfolioData;

  const museumProject = projects.find((p) => p.id === "infinite-museum")!;
  const studyosProject = projects.find((p) => p.id === "studyos")!;
  const trackerProject = projects.find((p) => p.id === "website-tracking-extension")!;
  const mossProject = projects.find((p) => p.id === "moss")!;

  return (
    <section id="works" className="relative py-28 lg:py-36 px-4 sm:px-8 lg:px-12 bg-[#0B0B0A] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-[#8C2634]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-20 w-[500px] h-[500px] bg-[#C3A77D]/08 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-28 lg:space-y-36">
        
        {/* CHAPTER 01 HEADER: Editorial Title & Supporting Thought */}
        <div className="border-b border-[#F1EEE8]/08 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="chapter-meta">
                CHAPTER 01 // SELECTED WORKS
              </span>
              <span className="w-8 h-[1px] bg-[#C3A77D]/40 inline-block" />
              <span className="text-xs text-[#B6B0A7]">
                04 Verified Architectures
              </span>
            </div>
            <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-[#F1EEE8]">
              Selected{" "}
              <span className="heading-serif-italic text-[#C3A77D] font-normal">
                Works.
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#B6B0A7] max-w-md font-sans italic leading-relaxed">
            &ldquo;Different ideas. Different disciplines. One curiosity to build.&rdquo;
          </p>
        </div>

        {/* =========================================================================
            PROJECT 01: THE INFINITE MUSEUM (MONUMENTAL HERO EXHIBITION SHOWCASE)
           ========================================================================= */}
        <div className="relative group cursor-pointer" onClick={() => setSelectedProject(museumProject)}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#141310]/70 border border-[#F1EEE8]/08 hover:border-[#C3A77D]/40 p-6 sm:p-10 lg:p-12 rounded-xs backdrop-blur-md transition-all duration-700 hover:shadow-[0_25px_60px_-15px_rgba(140,38,52,0.25)]">
            
            {/* Left Curatorial Narrative (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-3 text-xs">
                <span className="font-semibold text-[#D64B51] tracking-widest uppercase">
                  {museumProject.number} // FEATURED EXHIBITION
                </span>
                <span className="text-[#B6B0A7]">&bull;</span>
                <span className="text-[#C3A77D] tracking-wide">
                  {museumProject.category}
                </span>
              </div>

              <h3 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors leading-[1.05]">
                {museumProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#C3A77D] font-serif italic">
                {museumProject.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#B6B0A7] leading-relaxed font-sans">
                {museumProject.shortDesc}
              </p>

              {/* Verified Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#F1EEE8]/08">
                {museumProject.metrics?.map((m) => (
                  <div key={m.label} className="space-y-0.5">
                    <div className="text-2xl font-bold text-[#F1EEE8] font-sans">
                      {m.value}
                    </div>
                    <div className="text-[10px] text-[#B6B0A7] uppercase tracking-wider font-sans">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technologies & CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  {museumProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs bg-[#1A1916] border border-[#F1EEE8]/10 text-[#F1EEE8] rounded-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                  <span>VIEW SPECIFICATION</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D64B51] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>

            {/* Right Atmospheric Interactive Graph Scene (7 cols) */}
            <div className="lg:col-span-7 aspect-[16/10] sm:aspect-[16/9] bg-[#0E0D0B] border border-[#F1EEE8]/08 rounded-xs relative overflow-hidden flex flex-col justify-between p-6 bg-gradient-to-br from-[#1A0A0F] via-[#0E0D0B] to-[#14120F]">
              
              {/* Classical Arch + Constellation Graph SVG */}
              <div className="absolute inset-0 opacity-40">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line x1="20%" y1="35%" x2="48%" y2="52%" stroke="#D64B51" strokeWidth="1.5" strokeOpacity="0.6" strokeDasharray="4 4" />
                  <line x1="48%" y1="52%" x2="80%" y2="30%" stroke="#C3A77D" strokeWidth="1.5" strokeOpacity="0.5" />
                  <line x1="48%" y1="52%" x2="65%" y2="78%" stroke="#F1EEE8" strokeWidth="1.2" strokeOpacity="0.4" />
                  <line x1="25%" y1="75%" x2="48%" y2="52%" stroke="#F1EEE8" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="3 3" />
                  <circle cx="20%" cy="35%" r="7" fill="#D64B51" />
                  <circle cx="48%" cy="52%" r="12" fill="#8C2634" stroke="#D64B51" strokeWidth="2" />
                  <circle cx="80%" cy="30%" r="8" fill="#C3A77D" />
                  <circle cx="65%" cy="78%" r="6" fill="#F1EEE8" opacity="0.8" />
                  <circle cx="25%" cy="75%" r="6" fill="#D64B51" opacity="0.7" />
                </svg>
              </div>

              {/* Museum Department Pills */}
              <div className="relative z-10 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2 px-3 py-1 bg-[#141310]/90 border border-[#F1EEE8]/10 rounded-xs text-[#F1EEE8]">
                  <Compass className="w-3.5 h-3.5 text-[#D64B51]" />
                  <span>KNOWLEDGE GRAPH ENGINE</span>
                </div>
                <span className="text-[#C3A77D] font-serif italic text-sm">
                  Sound, Thought &amp; Computation
                </span>
              </div>

              {/* Interactive Node Spotlight Card */}
              <div className="relative z-10 self-center max-w-sm w-full bg-[#181714]/95 border border-[#C3A77D]/30 p-4 rounded-xs shadow-2xl backdrop-blur-md space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#C3A77D]">
                  <span className="uppercase tracking-wider font-semibold">Department: Philosophy &amp; CS</span>
                  <span className="text-[#D64B51] font-mono">NODE #42</span>
                </div>
                <div className="text-sm font-semibold text-[#F1EEE8]">
                  Computation, Mind &amp; Recursive Structures
                </div>
                <div className="text-xs text-[#B6B0A7] flex items-center justify-between pt-1">
                  <span>112 Graph Connections</span>
                  <span className="text-[#C3A77D] font-serif italic">Curated Journey #02</span>
                </div>
              </div>

              {/* Footer bar */}
              <div className="relative z-10 flex items-center justify-between text-[11px] text-[#B6B0A7] border-t border-[#F1EEE8]/08 pt-3">
                <span>Cytoscape.js &bull; Next.js &bull; TypeScript</span>
                <span className="text-[#D64B51] font-semibold">52 ACTIVE EXHIBITS</span>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            PROJECT 02 & 03: ASYMMETRICAL 2-COLUMN STORYTELLING (STUDYOS & TRACKER)
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* PROJECT 02: STUDYOS (7 cols) */}
          <div
            className="lg:col-span-7 bg-[#141310]/70 border border-[#F1EEE8]/08 hover:border-[#C3A77D]/40 p-6 sm:p-8 lg:p-10 rounded-xs flex flex-col justify-between group cursor-pointer transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            onClick={() => setSelectedProject(studyosProject)}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-xs">
                <span className="font-semibold text-[#D64B51] tracking-widest uppercase">
                  {studyosProject.number}
                </span>
                <span className="text-[#B6B0A7]">&bull;</span>
                <span className="text-[#C3A77D] tracking-wide">
                  {studyosProject.category}
                </span>
              </div>

              <h3 className="heading-display text-3xl sm:text-4xl text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                {studyosProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#C3A77D] font-serif italic">
                {studyosProject.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#B6B0A7] leading-relaxed font-sans">
                {studyosProject.shortDesc}
              </p>
            </div>

            {/* Visual Interface Workspace Scene */}
            <div className="my-8 aspect-[16/9] bg-[#0E0D0B] border border-[#F1EEE8]/08 rounded-xs p-5 flex flex-col justify-between bg-gradient-to-br from-[#12110E] via-[#0E0D0B] to-[#181512]">
              <div className="flex items-center justify-between border-b border-[#F1EEE8]/08 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#8C2634]" />
                  <span className="text-xs font-semibold text-[#F1EEE8] tracking-wider">
                    STUDYOS // DEEP WORK ENGINE
                  </span>
                </div>
                <span className="text-[11px] text-[#C3A77D] font-serif italic">
                  Active Sprint
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 my-auto">
                <div className="bg-[#181714] p-3.5 rounded-xs border border-[#F1EEE8]/08 space-y-2">
                  <div className="text-[11px] text-[#B6B0A7] flex justify-between">
                    <span>Sprint Interval</span>
                    <span className="text-[#D64B51] font-semibold">25:00</span>
                  </div>
                  <div className="w-full bg-[#201E1A] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#8C2634] h-full w-3/4" />
                  </div>
                  <div className="text-xs text-[#F1EEE8] font-medium truncate">
                    Algorithms &amp; System Design
                  </div>
                </div>

                <div className="bg-[#181714] p-3.5 rounded-xs border border-[#F1EEE8]/08 space-y-2">
                  <div className="text-[11px] text-[#B6B0A7]">Academic Velocity</div>
                  <div className="flex justify-between items-center text-xs text-[#F1EEE8]">
                    <span>Course Progress</span>
                    <span className="text-[#C3A77D] font-bold">92%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#F1EEE8]">
                    <span>Weekly Target</span>
                    <span className="text-emerald-400 font-bold">88%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B6B0A7] border-t border-[#F1EEE8]/08 pt-2.5">
                <span>Next.js &bull; TypeScript &bull; React</span>
                <span className="text-[#F1EEE8]">FULL-STACK SYSTEM</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-wrap gap-2">
                {studyosProject.technologies.slice(0, 3).map((t) => (
                  <span key={t} className="text-xs text-[#B6B0A7] px-2 py-0.5 bg-[#181714] border border-[#F1EEE8]/08">
                    {t}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                <span>VIEW SPEC</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D64B51]" />
              </span>
            </div>
          </div>

          {/* PROJECT 03: WEBSITE TRACKING EXTENSION (5 cols) */}
          <div
            className="lg:col-span-5 bg-[#141310]/70 border border-[#F1EEE8]/08 hover:border-[#C3A77D]/40 p-6 sm:p-8 lg:p-10 rounded-xs flex flex-col justify-between group cursor-pointer transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            onClick={() => setSelectedProject(trackerProject)}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-xs">
                <span className="font-semibold text-[#D64B51] tracking-widest uppercase">
                  {trackerProject.number}
                </span>
                <span className="text-[#B6B0A7]">&bull;</span>
                <span className="text-[#C3A77D] tracking-wide">
                  {trackerProject.category}
                </span>
              </div>

              <h3 className="heading-display text-2xl sm:text-3xl lg:text-4xl text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                {trackerProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#C3A77D] font-serif italic">
                {trackerProject.subtitle}
              </p>

              <p className="text-sm text-[#B6B0A7] leading-relaxed font-sans">
                {trackerProject.shortDesc}
              </p>
            </div>

            {/* Browser Interface Scene */}
            <div className="my-8 aspect-[4/3] bg-[#0E0D0B] border border-[#F1EEE8]/08 rounded-xs p-5 flex flex-col justify-between bg-gradient-to-br from-[#140C0F] via-[#0E0D0B] to-[#12110E]">
              <div className="flex items-center justify-between border-b border-[#F1EEE8]/08 pb-3">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#8C2634]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C3A77D]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#3B3A36]" />
                </div>
                <span className="text-[10px] font-semibold text-[#D64B51] tracking-wider uppercase">
                  MANIFEST V3 ACTIVE
                </span>
              </div>

              <div className="space-y-3 my-auto">
                <div className="bg-[#181714] p-3 rounded-xs border border-[#F1EEE8]/08 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-[#F1EEE8]">
                    <Timer className="w-4 h-4 text-[#C3A77D]" />
                    <span>github.com</span>
                  </div>
                  <span className="text-xs font-bold text-[#D64B51]">2h 14m</span>
                </div>

                <div className="flex items-end gap-1.5 h-12 pt-2 px-1">
                  {[35, 60, 45, 80, 95, 70, 50, 85, 65, 40, 75, 55].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-xs"
                      style={{
                        height: `${h}%`,
                        backgroundColor: h > 75 ? "#8C2634" : "#2A2824",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B6B0A7] border-t border-[#F1EEE8]/08 pt-2.5">
                <span>Local Storage Privacy</span>
                <span className="text-[#C3A77D]">100% Client-Side</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-[#B6B0A7]">Chrome Extension API</span>
              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                <span>VIEW SPEC</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D64B51]" />
              </span>
            </div>
          </div>

        </div>

        {/* =========================================================================
            PROJECT 04: MOSS (FULL-WIDTH ATMOSPHERIC MUSIC PLAYER EXPERIENCE)
           ========================================================================= */}
        <div
          className="bg-[#141310]/70 border border-[#F1EEE8]/08 hover:border-[#C3A77D]/40 p-6 sm:p-10 lg:p-12 rounded-xs group cursor-pointer transition-all duration-700 hover:shadow-[0_25px_60px_-15px_rgba(140,38,52,0.25)]"
          onClick={() => setSelectedProject(mossProject)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Audiophile Visual Canvas (7 cols) */}
            <div className="lg:col-span-7 aspect-[16/10] bg-[#0E0D0B] border border-[#F1EEE8]/08 rounded-xs p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#180A0E] via-[#0E0D0B] to-[#12110E] order-last lg:order-first">
              <div className="flex items-center justify-between border-b border-[#F1EEE8]/08 pb-3">
                <div className="flex items-center space-x-2 text-xs">
                  <Disc3 className="w-4 h-4 text-[#D64B51] animate-spin" style={{ animationDuration: "8s" }} />
                  <span className="font-semibold text-[#F1EEE8] tracking-wider uppercase">
                    MOSS ACOUSTIC ENGINE
                  </span>
                </div>
                <span className="text-xs text-[#C3A77D] font-serif italic">
                  Real-Time Waveform
                </span>
              </div>

              {/* Player Track Display */}
              <div className="space-y-4 my-auto">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-xs bg-[#241014] border border-[#C3A77D]/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-[#8C2634] border border-[#F1EEE8]/20" />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-[#F1EEE8]">
                      Modulation In D Minor
                    </div>
                    <div className="text-xs text-[#C3A77D] font-serif italic">
                      Algorithmic Soundscape Synthesis
                    </div>
                  </div>
                </div>

                {/* Animated Waveform Visualization */}
                <div className="flex items-end gap-1.5 h-14 pt-2">
                  {[20, 45, 80, 60, 95, 75, 40, 85, 100, 65, 50, 90, 70, 35, 80, 55, 90, 45, 60, 30].map(
                    (height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-[#8C2634] rounded-t-xs"
                        style={{
                          height: `${height}%`,
                          opacity: idx % 2 === 0 ? 0.95 : 0.65,
                        }}
                      />
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#B6B0A7] border-t border-[#F1EEE8]/08 pt-3">
                <span>Web Audio API &bull; React &bull; Tailwind CSS</span>
                <span className="text-[#C3A77D]">02:45 / 05:18</span>
              </div>
            </div>

            {/* Curatorial Text Block (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center space-x-3 text-xs">
                <span className="font-semibold text-[#D64B51] tracking-widest uppercase">
                  {mossProject.number}
                </span>
                <span className="text-[#B6B0A7]">&bull;</span>
                <span className="text-[#C3A77D] tracking-wide">
                  {mossProject.category}
                </span>
              </div>

              <h3 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                {mossProject.title}
              </h3>

              <p className="text-sm text-[#C3A77D] font-serif italic">
                {mossProject.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#B6B0A7] leading-relaxed font-sans">
                {mossProject.shortDesc}
              </p>

              <p className="text-xs text-[#B6B0A7] italic border-l-2 border-[#C3A77D] pl-3 py-1">
                {mossProject.curatorialNote}
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center space-x-2 text-xs font-semibold text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors">
                  <span>VIEW SPECIFICATION</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D64B51] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
