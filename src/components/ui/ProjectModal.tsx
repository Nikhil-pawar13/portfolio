"use client";

import React, { useEffect } from "react";
import { Project } from "@/types/portfolio";
import { X, ExternalLink, CheckCircle2, Layers, Code2 } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#141310] border border-[#C3A77D]/35 p-6 sm:p-8 lg:p-10 rounded-xs shadow-2xl overflow-y-auto max-h-[90vh] space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-[#F1EEE8]/08 pb-4">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-[#D64B51] uppercase">
              {project.number}
            </span>
            <span className="text-xs text-[#C3A77D] tracking-wide font-serif italic">
              // {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#B6B0A7] hover:text-[#F1EEE8] hover:bg-white/10 transition-colors focus:outline-none"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h2 className="heading-display text-3xl sm:text-4xl text-[#F1EEE8]">
            {project.title}
          </h2>
          <p className="text-sm text-[#C3A77D] font-serif italic">
            {project.subtitle}
          </p>
          <p className="text-sm sm:text-base text-[#B6B0A7] leading-relaxed pt-2 font-sans">
            {project.fullDesc}
          </p>
        </div>

        {/* Curatorial note */}
        {project.curatorialNote && (
          <div className="p-4 bg-[#1A1916] border-l-2 border-[#C3A77D] text-xs text-[#B6B0A7] italic">
            &ldquo;{project.curatorialNote}&rdquo;
          </div>
        )}

        {/* Project Metrics / Facts */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="bg-[#0E0D0B] border border-[#F1EEE8]/08 p-5 rounded-xs">
            <span className="text-[11px] font-semibold tracking-wider text-[#C3A77D] uppercase block mb-3">
              Architectural Telemetry
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="border-l border-[#F1EEE8]/10 pl-3 py-1">
                  <div className="text-xl font-bold text-[#F1EEE8] font-sans">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-[#B6B0A7] uppercase tracking-wider font-sans">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <div className="space-y-2.5">
          <span className="text-xs font-semibold tracking-wider text-[#F1EEE8] uppercase flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#D64B51]" />
            Applied Engineering Technologies
          </span>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="px-3 py-1 bg-[#1A1916] border border-[#F1EEE8]/10 text-xs text-[#F1EEE8] rounded-xs font-sans"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions / Links */}
        <div className="pt-4 border-t border-[#F1EEE8]/08 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs text-[#B6B0A7]">
            <CheckCircle2 className="w-4 h-4 text-[#D64B51]" />
            <span>Documented &amp; Built by Nikhil Pawar</span>
          </div>

          <div className="flex items-center space-x-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#8C2634] hover:bg-[#A82E3E] text-[#F1EEE8] text-xs font-medium transition-colors"
              >
                <span>OPEN LIVE EXHIBIT</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#1A1916] border border-[#F1EEE8]/15 text-[#F1EEE8] text-xs font-medium hover:bg-white/10 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-[#D64B51]" />
                <span>SOURCE CODE</span>
              </a>
            ) : (
              <span className="text-xs text-[#B6B0A7] px-3 py-1.5 bg-[#0E0D0B] border border-[#F1EEE8]/08">
                Repository Available on Inquiry
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
