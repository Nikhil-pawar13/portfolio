"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin (2px) crimson scroll-progress indicator pinned to the top viewport edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left pointer-events-none bg-gradient-to-r from-red-700 via-red-500 to-rose-400 shadow-[0_0_8px_rgba(220,38,38,0.6)]"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : scaleX,
      }}
    />
  );
};
