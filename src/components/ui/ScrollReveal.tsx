"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered reveal container or element using [0.22, 1, 0.36, 1] easing
 * and automatic prefers-reduced-motion fallback.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  staggerChildren,
  delay = 0,
  y = 24,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (staggerChildren !== undefined) {
    const containerVariants: Variants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren,
          delayChildren: delay,
        },
      },
    };

    return (
      <motion.div
        variants={prefersReducedMotion ? undefined : containerVariants}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.65, delay, ease: MOTION_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScrollRevealItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export const ScrollRevealItem: React.FC<ScrollRevealItemProps> = ({
  children,
  className = "",
  y = 20,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <motion.div
      variants={prefersReducedMotion ? undefined : itemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};
