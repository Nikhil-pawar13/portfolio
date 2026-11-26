"use client";

import React, { useState, useEffect, useRef } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);
  const activeRef = useRef("");

  const { navLinks, personal } = portfolioData;

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const isScrolled = window.scrollY > 24;
      if (scrolledRef.current !== isScrolled) {
        scrolledRef.current = isScrolled;
        setScrolled(isScrolled);
      }

      const sectionIds = ["projects", "about", "contact"];
      const scrollPos = window.scrollY + 220;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      let nextActive = "";

      if (nearBottom) {
        nextActive = "contact";
      } else {
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(sectionIds[i]);
          if (el && el.offsetTop <= scrollPos) {
            nextActive = sectionIds[i];
            break;
          }
        }
      }

      if (activeRef.current !== nextActive) {
        activeRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = drawerRef.current?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !drawerRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !drawerRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#07070A]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
            : "bg-transparent border-b border-white/[0.04] py-4 lg:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
            {/* Left: Clean Wordmark */}
            <a
              href="#hero"
              className="justify-self-start font-display font-bold text-sm sm:text-base tracking-[0.14em] text-[#F4F1EA] hover:text-red-400 transition-colors uppercase rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
            >
              {personal.name}
            </a>

            {/* Center: Glassmorphic Pill Container with Sliding Active Highlight */}
            <LayoutGroup id="primary-navbar">
              <nav
                aria-label="Primary navigation"
                className="hidden md:flex justify-self-center items-center gap-1 p-1 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/10"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase transition-colors duration-200 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 ${
                        isActive
                          ? "text-[#F4F1EA] font-semibold"
                          : "text-[#A1A1AA] hover:text-[#F4F1EA]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-[#F4F1EA]/[0.09] border border-red-500/35 shadow-[0_0_16px_rgba(220,38,38,0.2)]"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-10 font-medium ${
                          isActive ? "text-red-400" : "text-red-400/75"
                        }`}
                      >
                        {link.num}
                      </span>
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* Right: Primary Resume CTA (desktop) + Mobile Drawer Toggle */}
            <div className="justify-self-end flex items-center">
              <MagneticButton className="hidden md:inline-block">
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans tracking-wider uppercase text-[#07070A] bg-[#F4F1EA] hover:bg-white font-bold rounded-sm transition-all duration-200 shadow-sm hover:shadow-[0_0_22px_rgba(220,38,38,0.35)] hover:ring-1 hover:ring-red-500/40 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <span>RESUME</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#07070A] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="md:hidden p-2 rounded-sm bg-[#0E0E12] border border-white/[0.08] text-[#F4F1EA] hover:border-red-500/40 hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                aria-label="Toggle navigation drawer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#07070A]/95 backdrop-blur-xl md:hidden pt-24 px-6 pb-10 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="text-xs font-sans tracking-[0.2em] text-red-400/80 uppercase font-semibold">
                NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                className="px-2.5 py-1 text-xs font-sans text-[#A1A1AA] hover:text-[#F4F1EA] border border-white/[0.08] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                CLOSE
              </button>
            </div>

            <nav aria-label="Mobile links" className="space-y-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between p-4 rounded-sm border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 ${
                      isActive
                        ? "bg-[#0E0E12] border-red-500/50 text-[#F4F1EA] shadow-[0_0_20px_rgba(220,38,38,0.14)]"
                        : "bg-[#0E0E12]/60 border-white/[0.08] text-[#A1A1AA] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="font-serif italic text-lg text-red-400">
                        {link.num}
                      </span>
                      <span className="font-sans font-medium text-sm tracking-wider uppercase text-[#F4F1EA]">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/[0.08]">
            <div className="flex items-center justify-between text-sm font-sans text-[#A1A1AA]">
              <span>{personal.location}</span>
              <span>B.Tech CSE &bull; 2027</span>
            </div>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 px-6 rounded-sm bg-[#F4F1EA] hover:bg-white text-[#07070A] font-sans font-bold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
