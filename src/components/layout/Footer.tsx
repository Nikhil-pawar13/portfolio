"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const { personal, education, navLinks } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] py-12 px-4 sm:px-8 lg:px-12 text-sm font-sans text-[#A1A1AA]">
      {/* Faint Centered Crimson Top Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display font-bold text-base text-[#F4F1EA] tracking-widest uppercase">
            {personal.name}
          </div>
          <p className="text-sm text-[#A1A1AA]">
            B.Tech Computer Science &bull; {education.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-xs font-sans tracking-wider uppercase text-[#A1A1AA] hover:text-[#F4F1EA] transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
            >
              {link.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-xs font-sans tracking-wider uppercase text-red-400/90 hover:text-[#F4F1EA] transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-sm bg-[#0E0E12] border border-white/[0.08] text-[#F4F1EA] hover:border-red-500/45 hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
            aria-label="Scroll back to top"
          >
            <span className="text-xs font-sans font-medium uppercase tracking-wider">
              Top
            </span>
            <ArrowUp className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
