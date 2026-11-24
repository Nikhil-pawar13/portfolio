"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { Menu, X, ArrowUpRight, Compass } from "lucide-react";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeChapter, setActiveChapter] = useState("chapter-00");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const chapters = portfolioData.chapters;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Scroll Spy for active chapter
      const sectionIds = ["hero", "works", "about", "method", "philosophy", "contact"];
      const scrollPos = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveChapter(`chapter-0${i}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B0B0A]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-b border-white/5 py-4 lg:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand & Identity */}
            <a
              href="#hero"
              className="group flex items-center space-x-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C3A77D]"
            >
              <div className="w-8 h-8 rounded-full border border-[#C3A77D]/40 bg-[#141310] flex items-center justify-center text-[#C3A77D] group-hover:border-[#C3A77D] transition-colors">
                <Compass className="w-4 h-4 text-[#C3A77D]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-widest text-[#F1EEE8] group-hover:text-[#C3A77D] transition-colors leading-tight">
                  NIKHIL PAWAR
                </span>
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#7A756F] uppercase">
                  FUSION &bull; 2026
                </span>
              </div>
            </a>

            {/* Center: Persistent Shopify Editions Chapter Tracker */}
            <nav className="hidden xl:flex items-center space-x-1 p-1 rounded-full bg-[#141310]/80 border border-white/10 backdrop-blur-sm">
              {chapters.map((ch) => {
                const isActive = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider uppercase transition-all duration-200 flex items-center space-x-1.5 ${
                      isActive
                        ? "bg-[#C3A77D] text-[#0B0B0A] font-bold shadow-sm"
                        : "text-[#B6B0A7] hover:text-[#F1EEE8] hover:bg-white/5"
                    }`}
                  >
                    <span className={isActive ? "text-[#0B0B0A]" : "text-[#C3A77D] font-medium"}>
                      {ch.num}
                    </span>
                    <span className="text-[11px]">{ch.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right: Availability Badge & Action Dispatch */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-[#141310]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C3A77D] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C3A77D]"></span>
                </span>
                <span className="text-[11px] font-sans font-medium tracking-wider text-[#B6B0A7] uppercase">
                  OPEN TO INTERNSHIPS
                </span>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center space-x-1.5 px-4 py-1.5 text-xs font-sans tracking-wider text-[#0B0B0A] bg-[#F1EEE8] hover:bg-[#C3A77D] transition-all duration-300 font-bold rounded-sm shadow-md group"
              >
                <span>DISPATCH</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex xl:hidden items-center space-x-3">
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center space-x-1 px-3 py-1 text-xs font-sans font-semibold text-[#0B0B0A] bg-[#F1EEE8] rounded-sm"
              >
                <span>DISPATCH</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-sm bg-[#141310] border border-white/10 text-[#F1EEE8] hover:text-[#C3A77D] transition-colors focus:outline-none"
                aria-label="Toggle navigation drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Chapter Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0B0B0A]/95 backdrop-blur-xl xl:hidden pt-24 px-6 pb-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="text-xs font-sans tracking-[0.25em] text-[#C3A77D] uppercase border-b border-white/10 pb-3">
              PORTFOLIO CHAPTERS // FUSION
            </div>

            <nav className="space-y-3">
              {chapters.map((ch) => {
                const isActive = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between p-3.5 rounded-sm border transition-all ${
                      isActive
                        ? "bg-[#141310] border-[#C3A77D] text-[#F1EEE8]"
                        : "bg-[#0B0B0A] border-white/5 text-[#B6B0A7] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="font-serif italic text-lg text-[#C3A77D]">
                        {ch.num}
                      </span>
                      <span className="font-sans font-medium text-sm tracking-wider uppercase text-[#F1EEE8]">
                        {ch.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#7A756F]" />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between text-xs font-sans text-[#7A756F]">
              <span>INDORE, INDIA</span>
              <span>B.TECH CSE &bull; 2027</span>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-sm bg-[#F1EEE8] text-[#0B0B0A] font-sans font-bold text-xs tracking-wider uppercase"
            >
              <span>CONNECT WITH NIKHIL</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
