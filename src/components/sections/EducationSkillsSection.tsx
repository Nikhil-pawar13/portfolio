"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Layers } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  MOTION_EASE,
  ScrollReveal,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

export const EducationSkillsSection: React.FC = () => {
  const { personal, education, skillGroups } = portfolioData;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-12 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="02 // ABOUT & STACK"
          title="Background & Technical Stack"
        />

        {/* Balanced 2-Column Layout with Staggered Scroll Reveals */}
        <ScrollReveal
          staggerChildren={0.09}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left Column: Grounded Bio + Polished Education Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <ScrollRevealItem>
              <SpotlightCard className="p-6 sm:p-8">
                <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-red-400/80 uppercase mb-4">
                  About Me
                </h3>
                <p className="font-sans text-[15px] md:text-base leading-[1.75] tracking-normal text-zinc-300 max-w-prose">
                  {personal.bio}
                </p>
              </SpotlightCard>
            </ScrollRevealItem>

            <ScrollRevealItem className="flex-1 flex">
              <SpotlightCard className="p-6 w-full flex flex-col justify-center">
                <div className="flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.18em] text-red-400/80 uppercase mb-4">
                  <GraduationCap
                    className="w-4 h-4 text-red-400/90"
                    aria-hidden="true"
                  />
                  <span>Education</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F1EA] mb-1.5">
                    {education.degree}
                  </h3>
                  <p className="font-serif italic text-lg text-red-400/90 mb-3">
                    {education.institution}
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-[#A1A1AA] tracking-normal">
                    {education.period} &bull; CGPA {education.cgpa}
                  </p>
                </div>
              </SpotlightCard>
            </ScrollRevealItem>
          </div>

          {/* Right Column: 3 Balanced Skill Group Cards with Spotlight Borders */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {skillGroups.map((group) => (
              <ScrollRevealItem key={group.id} className="flex-1 flex">
                <SpotlightCard className="p-6 w-full flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3.5 mb-4">
                    <h3 className="font-sans text-sm font-semibold text-[#F4F1EA] tracking-wider uppercase flex items-center gap-2.5">
                      <Layers
                        className="w-4 h-4 text-red-400/90"
                        aria-hidden="true"
                      />
                      <span>{group.title}</span>
                    </h3>
                    <span className="font-mono text-xs text-[#A1A1AA] whitespace-nowrap">
                      {group.items.length} Skills
                    </span>
                  </div>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      group.items.length > 6 ? "max-w-[510px]" : ""
                    }`.trim()}
                  >
                    {group.items.map((skill, skillIdx) => (
                      <motion.span
                        key={skill}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 8 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.4,
                                delay: Math.min(skillIdx * 0.03, 0.2),
                                ease: MOTION_EASE,
                              }
                        }
                        className="font-sans text-[13px] font-medium text-zinc-300 bg-white/[0.04] border border-white/10 px-2.5 py-1.5 rounded-md hover:border-red-500/40 hover:text-white transition-colors"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollRevealItem>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
