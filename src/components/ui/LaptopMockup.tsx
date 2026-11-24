"use client";

import React from "react";
import { Compass, Eye, Sparkles } from "lucide-react";

export const LaptopMockup: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Warm ambient reflection glow under laptop */}
      <div className="absolute -bottom-6 inset-x-8 h-20 bg-gradient-to-r from-[#8C2634]/20 via-[#C3A77D]/25 to-[#8C2634]/20 rounded-full blur-2xl" />

      {/* Screen Lid Chassis */}
      <div className="relative bg-[#161513] p-2.5 sm:p-3 rounded-t-xl border border-white/15 shadow-2xl">
        {/* Top Camera & Sensor */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center space-x-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] border border-white/10" />
          <div className="w-1 h-1 rounded-full bg-[#C3A77D]/60" />
        </div>

        {/* Display Screen */}
        <div className="relative bg-[#0B0B0A] rounded-md overflow-hidden aspect-[16/10] border border-white/10 flex flex-col justify-between p-3.5 sm:p-4 bg-gradient-to-br from-[#141310] via-[#0B0B0A] to-[#161411]">
          
          {/* Mock Browser Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center space-x-1.5">
              <div className="w-2 h-2 rounded-full bg-[#8C2634]" />
              <div className="w-2 h-2 rounded-full bg-[#C3A77D]/70" />
              <div className="w-2 h-2 rounded-full bg-[#4A7C59]/80" />
            </div>
            <div className="px-3 py-0.5 rounded-full bg-[#141310] border border-white/10 text-[9px] font-sans text-[#B6B0A7] truncate max-w-[200px] flex items-center space-x-1.5">
              <span className="w-1 h-1 rounded-full bg-[#C3A77D]" />
              <span>theinfinitemuseum.space/exhibits</span>
            </div>
            <div className="w-3.5 h-3.5 rounded-full border border-[#C3A77D]/30 flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#C3A77D]" />
            </div>
          </div>

          {/* Exhibition Knowledge Graph Preview inside laptop */}
          <div className="relative flex-1 flex flex-col justify-center my-2 overflow-hidden">
            {/* SVG Graph Overlay */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <line x1="22%" y1="35%" x2="50%" y2="50%" stroke="#C3A77D" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="50%" y1="50%" x2="78%" y2="28%" stroke="#C3A77D" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="50%" y1="50%" x2="65%" y2="76%" stroke="#8C2634" strokeWidth="1.2" strokeOpacity="0.7" />
              <line x1="22%" y1="35%" x2="35%" y2="78%" stroke="#B6B0A7" strokeWidth="0.8" strokeOpacity="0.3" />
              <circle cx="22%" cy="35%" r="5" fill="#C3A77D" />
              <circle cx="50%" cy="50%" r="8" fill="#8C2634" />
              <circle cx="78%" cy="28%" r="4.5" fill="#F1EEE8" />
              <circle cx="65%" cy="76%" r="5.5" fill="#C3A77D" />
              <circle cx="35%" cy="78%" r="4" fill="#8C2634" opacity="0.8" />
            </svg>

            {/* In-screen overlay badge */}
            <div className="relative z-10 self-center bg-[#141310]/95 border border-[#C3A77D]/40 p-3 rounded-sm backdrop-blur-md max-w-[260px] text-center space-y-1 shadow-lg">
              <div className="flex items-center justify-center space-x-1.5 text-[#C3A77D]">
                <Compass className="w-3.5 h-3.5" />
                <span className="text-[10px] font-sans tracking-widest font-semibold uppercase">
                  THE INFINITE MUSEUM
                </span>
              </div>
              <p className="text-[9px] font-serif italic text-[#F1EEE8]">
                &ldquo;Where sound, thought &amp; computation meet&rdquo;
              </p>
              <div className="pt-1 flex items-center justify-center space-x-3 text-[8px] font-sans text-[#7A756F]">
                <span>52 Exhibits</span>
                <span>&bull;</span>
                <span>112 Connections</span>
              </div>
            </div>
          </div>

          {/* Screen Bottom Bar */}
          <div className="flex items-center justify-between text-[8px] font-sans text-[#7A756F] border-t border-white/5 pt-1.5">
            <span className="text-[#C3A77D] flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D] animate-pulse" />
              <span>STATUS: PRODUCTION ONLINE</span>
            </span>
            <span className="uppercase">ENGINEERED BY NIKHIL PAWAR</span>
          </div>

          {/* Screen Glass Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Screen Hinge & Laptop Base */}
      <div className="relative bg-[#1c1b18] h-3 sm:h-3.5 rounded-b-md border-x border-b border-white/15 flex items-center justify-center shadow-lg">
        <div className="w-16 h-1 rounded-full bg-[#0e0d0c]" />
      </div>

      {/* Laptop Lip Front Edge */}
      <div className="w-[96%] mx-auto h-1.5 bg-[#252320] rounded-b-lg border-b border-white/10" />
    </div>
  );
};
