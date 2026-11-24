"use client";

import React from "react";
import { Project } from "@/types/portfolio";
import { ArrowUpRight, Layers, Disc3, Timer } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group relative cursor-pointer bg-[#101010] border border-white/15 hover:border-[#D91F32]/60 transition-all duration-500 rounded-sm overflow-hidden flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_45px_-12px_rgba(217,31,50,0.25)]"
    >
      {/* Sheen reflection sweep */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/8 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Top Header metadata */}
      <div className="p-5 pb-3 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-2">
          <span className="font-body text-xs font-bold text-[#D91F32]">
            {project.number}
          </span>
          <span className="text-[11px] font-body font-bold text-[#A39FA1] tracking-wider uppercase">
            // {project.category}
          </span>
        </div>
        <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A39FA1] group-hover:text-[#F2F0EF] group-hover:border-[#D91F32] group-hover:bg-[#D91F32]/25 transition-all">
          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Visual Project Preview Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
        <div className="w-full aspect-[16/10] bg-[#070707] border border-white/15 rounded-sm relative overflow-hidden group-hover:border-white/30 transition-colors">
          
          {/* 01: THE INFINITE MUSEUM PREVIEW */}
          {project.previewType === "museum" && (
            <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-br from-[#160408] via-[#070707] to-[#0A0A0A]">
              {/* Background Graph Mesh */}
              <div className="absolute inset-0 opacity-45">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-dots-2" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" fill="#D91F32" opacity="0.4" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-dots-2)" />
                  <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="#D91F32" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
                  <line x1="50%" y1="50%" x2="80%" y2="35%" stroke="#D91F32" strokeWidth="1.5" strokeOpacity="0.5" />
                  <line x1="50%" y1="50%" x2="65%" y2="80%" stroke="#F2F0EF" strokeWidth="1" strokeOpacity="0.3" />
                  <circle cx="20%" cy="30%" r="5" fill="#D91F32" />
                  <circle cx="50%" cy="50%" r="9" fill="#D91F32" />
                  <circle cx="80%" cy="35%" r="6" fill="#F2F0EF" opacity="0.9" />
                  <circle cx="65%" cy="80%" r="5" fill="#F2F0EF" opacity="0.7" />
                </svg>
              </div>

              {/* Department Pills */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-body font-bold tracking-wider px-2.5 py-0.5 bg-[#D91F32]/25 border border-[#D91F32]/50 text-[#F2F0EF] uppercase">
                  GRAPH VISUALIZATION
                </span>
                <span className="text-[10px] font-body font-bold text-[#A39FA1]">
                  52 EXHIBITS
                </span>
              </div>

              {/* Node Focus Card */}
              <div className="relative z-10 p-2.5 bg-[#121214]/95 border border-white/15 rounded backdrop-blur-sm self-center w-full max-w-[220px] space-y-1">
                <div className="flex items-center space-x-1.5 text-[#D91F32]">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-body font-bold tracking-wider">
                    COMPUTATION &amp; MIND
                  </span>
                </div>
                <div className="text-[10px] font-body text-[#A39FA1] truncate">
                  Dep: Philosophy &bull; 112 Connections
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[10px] font-body font-bold text-[#A39FA1]">
                <span>CYTOSCAPE.JS</span>
                <span className="text-[#D91F32]">112 CONNECTIONS</span>
              </div>
            </div>
          )}

          {/* 02: STUDYOS PREVIEW */}
          {project.previewType === "studyos" && (
            <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-br from-[#0c0d10] via-[#070707] to-[#141010]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D91F32]" />
                  <span className="text-[11px] font-body font-bold tracking-wider text-[#F2F0EF]">
                    STUDYOS DASHBOARD
                  </span>
                </div>
                <span className="text-[10px] font-body font-bold text-[#A39FA1]">
                  FOCUS MODE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 my-auto">
                <div className="bg-[#141416] p-2.5 rounded border border-white/10 space-y-1.5">
                  <div className="text-[10px] font-body font-bold text-[#A39FA1] uppercase flex justify-between">
                    <span>Active Sprint</span>
                    <span className="text-[#D91F32]">25:00</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#D91F32] h-full w-2/3" />
                  </div>
                  <div className="text-[10px] font-body font-semibold text-[#F2F0EF] truncate">
                    Data Structures Revision
                  </div>
                </div>

                <div className="bg-[#141416] p-2.5 rounded border border-white/10 space-y-1.5">
                  <div className="text-[10px] font-body font-bold text-[#A39FA1] uppercase">
                    Courses
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-body font-semibold text-[#F2F0EF]">
                    <span>Algorithms</span>
                    <span className="text-emerald-400 font-bold">92%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-body font-semibold text-[#F2F0EF]">
                    <span>Operating Sys</span>
                    <span className="text-amber-400 font-bold">85%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-body font-bold text-[#A39FA1]">
                <span>FULL-STACK PRODUCTIVITY</span>
                <span className="text-[#F2F0EF]">ACADEMIC ENGINE</span>
              </div>
            </div>
          )}

          {/* 03: WEBSITE TRACKING EXTENSION PREVIEW */}
          {project.previewType === "tracker" && (
            <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-br from-[#070707] via-[#0E0E0E] to-[#14080b]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <span className="text-[10px] font-body font-bold text-[#D91F32] tracking-wider uppercase">
                  MANIFEST V3 ACTIVE
                </span>
              </div>

              <div className="my-auto space-y-2">
                <div className="flex items-center justify-between bg-[#141414] p-2.5 rounded border border-white/10">
                  <div className="flex items-center space-x-2">
                    <Timer className="w-4 h-4 text-[#D91F32]" />
                    <span className="text-[11px] font-body font-bold text-[#F2F0EF]">
                      github.com
                    </span>
                  </div>
                  <span className="text-[11px] font-body font-bold text-[#D91F32]">
                    2h 14m
                  </span>
                </div>

                <div className="flex items-end gap-1.5 h-7 pt-1 px-1">
                  {[40, 65, 30, 85, 95, 55, 75, 45, 90, 60].map((val, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t-sm"
                      style={{
                        height: `${val}%`,
                        backgroundColor: val > 70 ? "#D91F32" : "#383838",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-body font-bold text-[#A39FA1]">
                <span>BROWSER TRACKER</span>
                <span className="text-[#F2F0EF]">LOCAL PRIVACY FIRST</span>
              </div>
            </div>
          )}

          {/* 04: MOSS MUSIC PLAYER PREVIEW */}
          {project.previewType === "moss" && (
            <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-br from-[#0c0507] via-[#070707] to-[#18080c]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center space-x-1.5">
                  <Disc3 className="w-4 h-4 text-[#D91F32] animate-spin" style={{ animationDuration: "6s" }} />
                  <span className="text-[11px] font-body font-bold tracking-wider text-[#F2F0EF]">
                    NOW PLAYING
                  </span>
                </div>
                <span className="text-[10px] font-body font-bold text-[#D91F32]">
                  WEB AUDIO API
                </span>
              </div>

              <div className="my-auto space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded bg-[#220a0e] border border-[#D91F32]/40 flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-[#D91F32]" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-body font-bold text-[#F2F0EF] truncate">
                      Modulation In D Minor
                    </div>
                    <div className="text-[10px] font-body text-[#A39FA1]">
                      Algorithmic Soundscape
                    </div>
                  </div>
                </div>

                <div className="flex items-end gap-1 h-8 pt-1">
                  {[25, 60, 85, 40, 100, 75, 50, 90, 65, 30, 80, 45, 95, 70, 35].map(
                    (height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-[#D91F32] rounded-t-sm"
                        style={{
                          height: `${height}%`,
                          opacity: i % 2 === 0 ? 0.95 : 0.65,
                        }}
                      />
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-body font-bold text-[#A39FA1]">
                <span>WEB MUSIC PLAYER</span>
                <span className="text-[#F2F0EF]">HI-FI AUDIO</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Card Content & Text */}
      <div className="p-5 pt-2 space-y-3">
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F2F0EF] tracking-tight group-hover:text-[#D91F32] transition-colors">
          {project.title}
        </h3>

        <p className="text-xs font-body font-medium text-[#A39FA1] leading-relaxed line-clamp-2">
          {project.shortDesc}
        </p>

        {/* Technology Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-body font-semibold px-2.5 py-0.5 bg-[#161616] border border-white/10 text-[#F2F0EF] group-hover:border-white/20"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[11px] font-body font-bold px-1.5 py-0.5 text-[#D91F32]">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs font-body font-bold text-[#A39FA1] group-hover:text-[#F2F0EF] transition-colors">
        <span className="tracking-wider uppercase">
          VIEW SPECIFICATIONS
        </span>
        <span className="text-[#D91F32] group-hover:translate-x-1 transition-transform">
          &rarr;
        </span>
      </div>
    </div>
  );
};
