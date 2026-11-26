"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const contentItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE,
    },
  },
};

export const HeroSection: React.FC = () => {
  const { personal, contact } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax: FUSION drifts upward slower than the portrait,
  // while the centerpiece gently fades and scales out into Selected Works.
  const fusionY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const centerpieceOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const centerpieceScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-10 px-4 sm:px-8 lg:px-12 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between gap-2 sm:gap-4">
        {/* Top / Centerpiece: Massive Crimson FUSION Backdrop + Red Rim-Lit Portrait */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: centerpieceOpacity,
                  scale: centerpieceScale,
                }
          }
          className="relative flex-1 flex items-end justify-center min-h-[270px] sm:min-h-[340px] lg:min-h-[310px] pt-2 sm:pt-4"
        >
          {/* Localized Soft Crimson Radial Backlight Behind Shoulders & Head */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[44%] w-[280px] h-[280px] sm:w-[440px] sm:h-[400px] lg:w-[540px] lg:h-[460px] rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, rgba(220, 38, 38, 0.18) 0%, rgba(153, 27, 27, 0.08) 52%, transparent 75%)",
            }}
          />

          {/* Centered Massive Crimson Gradient FUSION Display Typography */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: fusionY }}
            className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-[54%] flex items-center justify-center z-0 overflow-visible"
          >
            <motion.span
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, ease: EASE }
              }
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.85] text-center whitespace-nowrap bg-clip-text text-transparent"
              style={{
                fontSize: "clamp(5.5rem, 17vw, 15rem)",
                backgroundImage:
                  "linear-gradient(180deg, #EF4444 0%, #DC2626 42%, #450A0A 92%, rgba(69, 10, 10, 0.15) 100%)",
              }}
            >
              FUSION
            </motion.span>
          </motion.div>

          {/* Red Rim-Lit Portrait Layered Over FUSION with Bottom Fade Mask */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            className="relative z-10 flex items-end justify-center w-full"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.8, delay: 0.15, ease: EASE }
              }
              className="relative w-[220px] sm:w-[270px] md:w-[300px] lg:w-[clamp(245px,36vh,340px)] aspect-[3/4] flex items-end justify-center"
            >
              <Image
                src="/images/profile-rim.webp"
                alt={`${personal.name} portrait`}
                width={768}
                height={1024}
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 300px, 340px"
                className="w-full h-full object-contain object-bottom portrait-mask drop-shadow-[0_24px_50px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom 2-Column Editorial Content & Action Bar */}
        <motion.div
          variants={prefersReducedMotion ? undefined : contentContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          className="relative z-20 -mt-6 sm:-mt-8 pt-4 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          {/* Left Column: Status Pill, Name Lockup, Role Line & Subtitle */}
          <div className="lg:col-span-7 space-y-3">
            <motion.div
              variants={prefersReducedMotion ? undefined : contentItemVariants}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-red-500/25"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <span className="text-xs sm:text-[13px] font-sans font-medium text-[#F4F1EA]">
                {personal.availabilityStatus}
              </span>
            </motion.div>

            <motion.div
              variants={prefersReducedMotion ? undefined : contentItemVariants}
              className="space-y-1.5"
            >
              <h1 className="heading-display text-3xl sm:text-5xl lg:text-[3.25rem] text-[#F4F1EA]">
                {personal.name}
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-red-400/90 leading-snug tracking-normal">
                {personal.heroRoleLine}
              </p>
            </motion.div>

            <motion.p
              variants={prefersReducedMotion ? undefined : contentItemVariants}
              className="font-sans text-[15px] text-[#A1A1AA] max-w-2xl leading-relaxed tracking-normal"
            >
              {personal.heroSubtitle}
            </motion.p>
          </div>

          {/* Right Column: Primary & Secondary CTAs + Direct Icon Links */}
          <motion.div
            variants={prefersReducedMotion ? undefined : contentItemVariants}
            className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5"
          >
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-3">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#F4F1EA] hover:bg-white text-[#07070A] font-sans font-bold text-sm tracking-wide transition-all duration-200 shadow-sm hover:shadow-[0_0_24px_rgba(220,38,38,0.35)] hover:ring-1 hover:ring-red-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.08] text-[#F4F1EA] border border-white/15 hover:border-red-500/45 font-sans font-semibold text-sm tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                <span>Download Resume</span>
                <ArrowUpRight
                  className="w-4 h-4 text-red-400"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#0E0E12]/90 border border-white/[0.08] hover:border-red-500/45 text-sm text-[#A1A1AA] hover:text-[#F4F1EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                <GitHubIcon className="w-4 h-4 text-red-400/90" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#0E0E12]/90 border border-white/[0.08] hover:border-red-500/45 text-sm text-[#A1A1AA] hover:text-[#F4F1EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                <LinkedInIcon className="w-4 h-4 text-red-400/90" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#0E0E12]/90 border border-white/[0.08] hover:border-red-500/45 text-sm text-[#A1A1AA] hover:text-[#F4F1EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
              >
                <Mail className="w-4 h-4 text-red-400/90" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
