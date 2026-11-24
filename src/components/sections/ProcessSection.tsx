"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Search, Compass, Layout, Code2, Sparkles, ArrowRight } from "lucide-react";

export const ProcessSection: React.FC = () => {
  const { process } = portfolioData;

  const iconMap: Record<string, React.ReactNode> = {
    "01": <Search className="w-5 h-5 text-[#C3A77D]" />,
    "02": <Compass className="w-5 h-5 text-[#C3A77D]" />,
    "03": <Layout className="w-5 h-5 text-[#C3A77D]" />,
    "04": <Code2 className="w-5 h-5 text-[#C3A77D]" />,
    "05": <Sparkles className="w-5 h-5 text-[#C3A77D]" />,
  };

  const methods = [
    {
      step: "01",
      title: "Discover",
      focus: "Problem Discovery & Domain Research",
      desc: "Beginning every system with rigorous inquiry: deconstructing technical constraints, user intentions, and the underlying conceptual challenge before writing a single line of code.",
      artifacts: ["Constraint Analysis", "Domain Inquiries", "Boundary Specifications"],
    },
    {
      step: "02",
      title: "Plan",
      focus: "System Architecture & Data Modeling",
      desc: "Architecting component topologies, data lifecycles, state boundaries, and API schemas to establish a resilient foundation that scales without unnecessary cognitive complexity.",
      artifacts: ["Component Topology", "State Machine Schemas", "Graph Traversal Logic"],
    },
    {
      step: "03",
      title: "Design",
      focus: "Interaction Flow & Sensory Polish",
      desc: "Sculpting digital interfaces that feel calm and intuitive: balancing spatial negative space, typography, responsive adaptability, and thoughtful micro-interactions.",
      artifacts: ["Typographic Systems", "Interactive Wireframes", "Motion Choreography"],
    },
    {
      step: "04",
      title: "Develop",
      focus: "Frontend Engineering & Component Build",
      desc: "Writing modular, strongly-typed TypeScript and composing performant React 19 / Next.js 16 components with strict attention to semantic structure and render budgets.",
      artifacts: ["Type-Safe Codebases", "Zero-Lag Render Loops", "Web API Integrations"],
    },
    {
      step: "05",
      title: "Refine",
      focus: "Performance Profiling & Polish",
      desc: "Conducting rigorous cross-viewport verification, auditing Lighthouse scores, verifying screen contrast and keyboard focus accessibility, and eliminating interaction latency.",
      artifacts: ["Core Web Vitals Check", "Cross-Device Profiling", "A11y Standards"],
    },
  ];

  return (
    <section id="method" className="relative py-28 lg:py-36 px-4 sm:px-8 lg:px-12 bg-[#0B0B0A] border-t border-white/10 overflow-hidden">
      {/* Subtle classical architectural grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141310_1px,transparent_1px),linear-gradient(to_bottom,#141310_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Warm ambient atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#C3A77D]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/10 pb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center space-x-3 text-[#C3A77D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
              <span className="text-xs font-sans tracking-[0.25em] font-medium uppercase text-[#C3A77D]">
                CHAPTER 03 &bull; METHODOLOGY
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl text-[#F1EEE8] tracking-tight font-extrabold uppercase leading-[0.95]">
              HOW I BUILD <br />
              <span className="font-serif italic font-normal text-[#C3A77D] lowercase tracking-normal">
                from inquiry to polished artifact
              </span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-[#B6B0A7] max-w-md leading-relaxed font-light">
            Quality in software is neither an accident nor an afterthought. It is the cumulative outcome of an intentional
            sequence that values clarity of purpose before implementation speed.
          </p>
        </div>

        {/* 5-Phase Horizontal Timeline Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-5 relative">
          {methods.map((stage, idx) => (
            <div
              key={stage.step}
              className="relative p-6 rounded-sm bg-[#141310] border border-white/10 hover:border-[#C3A77D]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg"
            >
              {/* Step indicator header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif italic text-2xl sm:text-3xl font-medium text-[#C3A77D] group-hover:text-[#F1EEE8] transition-colors">
                    {stage.step}
                  </span>
                  <div className="p-2 rounded bg-[#0B0B0A] border border-white/10 group-hover:border-[#C3A77D]/30 transition-colors">
                    {iconMap[stage.step]}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl text-[#F1EEE8] font-bold tracking-tight uppercase">
                    {stage.title}
                  </h3>
                  <div className="text-[11px] font-sans font-medium text-[#C3A77D] uppercase tracking-wider">
                    {stage.focus}
                  </div>
                </div>

                <p className="font-sans text-xs text-[#B6B0A7] leading-relaxed font-light pt-2 border-t border-white/5">
                  {stage.desc}
                </p>
              </div>

              {/* Artifact Deliverables list */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-1.5">
                <span className="text-[9px] font-sans text-[#7A756F] uppercase tracking-widest block font-medium">
                  KEY ARTIFACTS
                </span>
                {stage.artifacts.map((art) => (
                  <div key={art} className="flex items-center space-x-1.5 text-[11px] font-sans text-[#B6B0A7]">
                    <span className="w-1 h-1 rounded-full bg-[#C3A77D]/60" />
                    <span>{art}</span>
                  </div>
                ))}
              </div>

              {/* Connecting arrow for larger screens */}
              {idx < methods.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 pointer-events-none text-[#C3A77D]/40">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quality Commitment Footer Note */}
        <div className="p-6 rounded-sm bg-[#141310] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#B6B0A7]">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-[#C3A77D]" />
            <span className="font-medium text-[#F1EEE8]">
              ARCHITECTURAL PRINCIPLE:
            </span>
            <span>Eliminating premature optimization while engineering for predictable long-term maintainability.</span>
          </div>
          <span className="text-[#7A756F] uppercase tracking-wider font-medium text-[11px]">
            CONTINUOUS REFACTORING &bull; ZERO TECHNICAL DEBT
          </span>
        </div>
      </div>
    </section>
  );
};
