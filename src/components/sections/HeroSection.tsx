"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { ArrowDown, Compass } from "lucide-react";

export const HeroSection: React.FC = () => {
  const { personal, heroStats } = portfolioData;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[880px] max-h-[100vh] min-h-[640px] flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-8 lg:px-12 overflow-hidden bg-[#0B0B0A]"
    >
      {/* ATMOSPHERIC BACKGROUND: Renaissance Warmth & Contemporary Shadows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Primary warm crimson halo behind portrait */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] sm:w-[750px] lg:w-[900px] h-[500px] sm:h-[750px] lg:h-[900px] rounded-full bg-[#8C2634]/20 blur-[130px] lg:blur-[180px] transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePos.x * 45}px, ${mousePos.y * 45}px)`,
          }}
        />
        {/* Antique Bronze / Warm Gold Ambient Radiance */}
        <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] rounded-full bg-[#C3A77D]/08 blur-[140px]" />
        
        {/* Classical Geometry / Renaissance Architectural Wireframe Overlay */}
        <div className="absolute inset-0 opacity-[0.06] select-none pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="arch-grid" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#F1EEE8" strokeWidth="0.5" strokeDasharray="2 4" />
                <circle cx="60" cy="60" r="58" fill="none" stroke="#F1EEE8" strokeWidth="0.3" strokeDasharray="1 3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arch-grid)" />
            {/* Concentric orbital rings symbolizing computation and astronomy */}
            <circle cx="50%" cy="40%" r="280" fill="none" stroke="#C3A77D" strokeWidth="0.8" strokeOpacity="0.4" />
            <circle cx="50%" cy="40%" r="420" fill="none" stroke="#C3A77D" strokeWidth="0.4" strokeOpacity="0.25" strokeDasharray="6 6" />
          </svg>
        </div>

        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-radial-hero opacity-80" />
      </div>

      {/* CENTRAL STAGE: Integrated Typography & 3D Portrait Overlap */}
      <div className="relative z-10 flex-1 flex items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] my-auto">
        {/* Masthead Typography "FUSION" centered in background */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 flex justify-center pointer-events-none select-none px-4 sm:px-8 anim-scene-reveal">
          <div className="w-full max-w-7xl mx-auto flex justify-center">
            <svg
              viewBox="0 0 1400 240"
              className="w-full h-auto max-h-[25vh] sm:max-h-[32vh] lg:max-h-[38vh] select-none pointer-events-none drop-shadow-[0_0_80px_rgba(140,38,52,0.4)]"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="fusionClassicalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E03848" />
                  <stop offset="50%" stopColor="#8C2634" />
                  <stop offset="100%" stopColor="#4A1017" />
                </linearGradient>
              </defs>
              <text
                x="50%"
                y="75%"
                textAnchor="middle"
                fill="url(#fusionClassicalGrad)"
                className="select-none"
                style={{
                  fontFamily: "var(--font-sans), 'Instrument Sans', sans-serif",
                  fontSize: "210px",
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                }}
                textLength="1160"
                lengthAdjust="spacingAndGlyphs"
              >
                FUSION
              </text>
            </svg>
          </div>
        </div>

        {/* Foreground 3D Portrait overlapping FUSION */}
        <div
          className="relative z-20 w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[440px] aspect-[3/4] flex items-end justify-center transition-transform duration-300 ease-out"
          style={{
            transform: `rotateY(${mousePos.x * 8}deg) rotateX(${-mousePos.y * 8}deg)`,
          }}
        >
          {/* Subtle warm rim glow halo */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#8C2634]/30 via-[#C3A77D]/15 to-transparent blur-3xl transform scale-100 pointer-events-none" />

          {/* Nikhil's Studio Portrait */}
          <div className="relative w-full h-full flex items-end justify-center">
            <Image
              src="/images/profile-rim.webp"
              alt="Nikhil Pawar — Creative Technologist Portrait"
              width={768}
              height={1024}
              priority
              className="w-auto h-full max-h-[400px] sm:max-h-[480px] lg:max-h-[540px] object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            />

            {/* Seamless canvas fade at the torso base */}
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/80 to-transparent pointer-events-none" />
          </div>

          {/* Floating Renaissance Coordinate Tag */}
          <div
            className="absolute bottom-2 sm:bottom-4 right-0 sm:right-2 z-30 bg-[#141310]/95 border border-[#C3A77D]/30 px-3 py-1.5 rounded-xs shadow-2xl backdrop-blur-md flex items-center space-x-2.5 transition-transform duration-300 ease-out"
            style={{
              transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D64B51] animate-pulse" />
            <div className="text-left">
              <div className="text-[11px] font-semibold text-[#F1EEE8] tracking-wider uppercase font-sans">
                NIKHIL PAWAR
              </div>
              <div className="text-[10px] text-[#C3A77D] font-normal tracking-wide font-sans">
                Computer Science &bull; 2027
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LAYER 3: Editorial Narrative Framing (Bottom Information Architecture) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full pt-8 border-t border-[#F1EEE8]/08">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          
          {/* Left Narrative Block (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center space-x-3">
              <span className="chapter-meta">
                CHAPTER 00 // FUSION
              </span>
              <span className="w-8 h-[1px] bg-[#C3A77D]/40 inline-block" />
              <span className="text-xs text-[#B6B0A7] font-sans tracking-wide">
                {personal.role}
              </span>
            </div>

            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-[#F1EEE8] leading-[1.05]">
              Where technology meets{" "}
              <span className="heading-serif-italic text-[#C3A77D] font-normal">
                imagination.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#B6B0A7] max-w-xl leading-relaxed font-sans font-normal pt-1">
              {personal.intro}
            </p>
          </div>

          {/* Right Curatorial Perspective Block (5 cols) */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col justify-between lg:items-end space-y-4 sm:space-y-0 lg:space-y-4">
            {/* The Infinite Museum Note */}
            <div className="p-4 bg-[#141310]/80 border border-[#F1EEE8]/08 rounded-xs max-w-sm backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-[#C3A77D] mb-1.5">
                <Compass className="w-3.5 h-3.5 text-[#D64B51]" />
                <span className="text-[11px] font-semibold tracking-wider uppercase">
                  {heroStats.projectAssociation}
                </span>
              </div>
              <p className="text-xs text-[#B6B0A7] leading-relaxed">
                52 active exhibits, 112 curated graph connections uniting Computer Science, Philosophy, and Music.
              </p>
            </div>

            {/* Scroll to Explore Invitation */}
            <a
              href="#works"
              className="group inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#F1EEE8] hover:text-[#C3A77D] transition-colors py-1"
            >
              <span>EXPLORE EXHIBITION</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D64B51] transform group-hover:translate-y-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
