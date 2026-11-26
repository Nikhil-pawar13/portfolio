"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useHasFinePointer } from "@/lib/useHasFinePointer";

/**
 * Fixed, GPU-accelerated ambient crimson atmosphere behind the application:
 * - Two slow-drifting crimson/rose radial orbs
 * - Subtle pointer-reactive spotlight glow (disabled on touch & reduced-motion)
 * - Ultra-subtle SVG noise grain overlay to prevent dark gradient banding
 */
export const AmbientBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useHasFinePointer();
  const pointerEnabled = hasFinePointer && !prefersReducedMotion;

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const spotlightOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(220, 38, 38, 0.08), transparent 72%)`;

  useEffect(() => {
    if (!pointerEnabled) {
      spotlightOpacity.set(0);
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      spotlightOpacity.set(1);
    };

    const handleMouseLeave = () => {
      spotlightOpacity.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, spotlightOpacity, pointerEnabled]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#07070A]"
    >
      {/* Slow-drifting ambient crimson radial orbs */}
      <div className="absolute -top-[18%] right-[-8%] h-[540px] w-[540px] md:h-[720px] md:w-[720px] rounded-full bg-red-700/10 blur-[120px] will-change-transform animate-orb-drift-a" />
      <div className="absolute -bottom-[20%] -left-[10%] h-[480px] w-[480px] md:h-[660px] md:w-[660px] rounded-full bg-rose-900/10 blur-[120px] will-change-transform animate-orb-drift-b" />

      {/* Pointer-reactive subtle crimson spotlight */}
      {pointerEnabled && (
        <motion.div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: spotlightBackground,
            opacity: spotlightOpacity,
          }}
        />
      )}

      {/* Ultra-subtle SVG noise / film grain to prevent dark gradient banding */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};
