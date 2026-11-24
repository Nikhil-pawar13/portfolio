"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, Compass } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B0B0A] border-t border-white/10 py-12 px-4 sm:px-8 lg:px-12 text-xs font-sans text-[#B6B0A7]">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Left: Branding & Colophon */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#C3A77D]" />
              <span className="font-display font-bold text-lg text-[#F1EEE8] tracking-widest uppercase">
                {portfolioData.personal.name}
              </span>
            </div>
            <p className="font-sans text-xs text-[#7A756F] font-light">
              Computer Science Undergraduate &bull; Oriental University, Indore
            </p>
          </div>

          {/* Center: Philosophy Tagline */}
          <div className="font-serif italic text-base text-[#C3A77D] text-left md:text-center">
            &ldquo;Where technology meets imagination.&rdquo;
          </div>

          {/* Right: Geographical Telemetry & Back to Top */}
          <div className="flex items-center space-x-6">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] text-[#7A756F] uppercase tracking-wider">
                COORDINATES
              </div>
              <div className="text-xs text-[#B6B0A7]">
                22.7196° N, 75.8577° E
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="group flex items-center space-x-2 px-3.5 py-2 rounded-sm bg-[#141310] border border-white/10 text-[#F1EEE8] hover:border-[#C3A77D] hover:text-[#C3A77D] transition-all focus:outline-none"
              aria-label="Scroll back to top"
            >
              <span className="text-[11px] font-sans font-medium uppercase tracking-wider">
                TOP
              </span>
              <ArrowUp className="w-3.5 h-3.5 transform group-hover:-translate-y-0.5 transition-transform text-[#C3A77D]" />
            </button>
          </div>
        </div>

        {/* Bottom Colophon Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#7A756F]">
          <div>
            &copy; 2026 NIKHIL PAWAR &bull; FUSION EDITORIAL SYSTEM
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
            <span>REACT 19 &bull; NEXT.JS 16 &bull; TAILWIND CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
