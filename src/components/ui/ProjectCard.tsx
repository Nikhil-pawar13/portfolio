"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MOTION_EASE } from "@/components/ui/ScrollReveal";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function getDomainLabel(project: ProjectItem): string {
  if (!project.liveUrl) {
    return `${project.id}.local`;
  }
  try {
    return new URL(project.liveUrl).hostname;
  } catch {
    return project.id;
  }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mediaLeft = index % 2 === 1;
  const domainLabel = getDomainLabel(project);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.65, ease: MOTION_EASE }
      }
    >
      <SpotlightCard
        className="p-6 md:p-8"
        surfaceGlowRadius={650}
        borderGlowRadius={420}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Media Frame: Browser Bezel + 16:9 Screenshot */}
          <div
            className={`lg:col-span-6 order-1 ${
              mediaLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#07070A] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              {/* Subtle Dark Browser Bezel Bar */}
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-white/[0.03] border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>

                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-400 truncate max-w-[220px]">
                  {domainLabel}
                </span>
              </div>

              {/* 16:9 Visual Frame */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#07070A]">
                {/* Subtle Top Light-Sheen Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07] opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />

                {!imgError ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onError={() => setImgError(true)}
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center bg-gradient-to-br from-[#0E0E12] via-[#19090C] to-[#07070A]">
                    <span className="text-xl font-semibold tracking-tight text-[#F4F1EA]">
                      {project.title}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-mono text-red-400/90">
                      {domainLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`lg:col-span-6 order-2 ${
              mediaLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-red-400/80 mb-2">
              {project.number} {"//"} {project.category}
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#F4F1EA] mb-3">
              {project.title}
            </h3>

            <p className="text-[15px] leading-relaxed text-zinc-300 tracking-normal mb-5">
              {project.description}
            </p>

            {project.bullets && project.bullets.length > 0 && (
              <ul className="space-y-2.5 mb-6">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400 tracking-normal"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-red-500/70 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Standardized Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-7">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-md bg-white/[0.04] border border-white/10 text-zinc-300 font-sans"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 h-10 px-5 text-sm font-medium rounded-lg bg-[#F4F1EA] hover:bg-white text-[#07070A] transition-all duration-200 hover:shadow-[0_0_20px_rgba(220,38,38,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 h-10 px-5 text-sm font-medium rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-[#F4F1EA] border border-white/15 hover:border-red-500/45 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                <GitHubIcon className="w-4 h-4 text-zinc-300" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 text-red-400/90 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};
