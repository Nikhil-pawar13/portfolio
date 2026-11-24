"use client";

import React from "react";
import { EducationSkillsSection } from "./EducationSkillsSection";
import { ProcessSection } from "./ProcessSection";

export const EducationProcessSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[400px] bg-[#D91F32]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Education & Skills (6 cols) */}
          <div className="lg:col-span-6">
            <EducationSkillsSection />
          </div>

          {/* Right Column: How I Build / Process Timeline (6 cols) */}
          <div className="lg:col-span-6">
            <ProcessSection />
          </div>
        </div>
      </div>
    </section>
  );
};
