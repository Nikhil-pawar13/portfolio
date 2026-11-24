"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Sparkles } from "lucide-react";

export const StatementSection: React.FC = () => {
  return (
    <section id="philosophy" className="relative py-28 lg:py-36 px-4 sm:px-8 lg:px-12 bg-[#0B0B0A] border-t border-white/10 overflow-hidden">
      {/* Background Renaissance Warm Ambiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-r from-[#8C2634]/15 via-[#C3A77D]/10 to-[#8C2634]/15 rounded-full blur-[170px] pointer-events-none" />

      {/* Subtle classical architectural framing */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="relative rounded-sm p-10 sm:p-16 lg:p-24 overflow-hidden bg-gradient-to-b from-[#141310] via-[#161411] to-[#141310] border border-[#C3A77D]/30 shadow-[0_20px_70px_rgba(140,38,52,0.15)]">
          
          {/* Classical Corner Accents */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#C3A77D]/50" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#C3A77D]/50" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#C3A77D]/50" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#C3A77D]/50" />

          {/* Watermark in background */}
          <div className="absolute -bottom-10 right-4 font-serif italic text-9xl text-white/[0.02] select-none pointer-events-none tracking-tight">
            FUSION
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 sm:space-y-12">
            {/* Chapter Tag */}
            <div className="inline-flex items-center justify-center space-x-3 text-[#C3A77D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
              <span className="text-xs font-sans tracking-[0.25em] font-medium uppercase text-[#C3A77D]">
                CHAPTER 04 &bull; ETHOS &amp; PHILOSOPHY
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
            </div>

            {/* Giant Architectural Serif Statement */}
            <blockquote className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-[#F1EEE8] tracking-tight leading-[1.2]">
              &ldquo;Good technology should not only work. It should feel thoughtful, clear and meaningful.&rdquo;
            </blockquote>

            {/* Narrative Explanation */}
            <p className="font-sans text-sm sm:text-base text-[#B6B0A7] max-w-2xl mx-auto leading-relaxed font-light">
              In an era dominated by disposable software and uncalibrated velocity, I strive to build digital artifacts
              that respect human attention—grounded in foundational engineering, guided by architectural proportion, and
              elevated through sensory care.
            </p>

            {/* Colophon & Signature */}
            <div className="pt-6 border-t border-white/10 flex flex-col items-center space-y-3">
              <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.2em] font-medium text-[#C3A77D] uppercase">
                <span className="w-6 h-[1px] bg-[#C3A77D]/40" />
                <span>NIKHIL PAWAR</span>
                <span className="w-6 h-[1px] bg-[#C3A77D]/40" />
              </div>
              <div className="text-xs font-sans text-[#7A756F] uppercase tracking-wider">
                COMPUTER SCIENCE STUDENT &bull; ORIENTAL UNIVERSITY, INDORE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
