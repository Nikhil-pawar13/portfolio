"use client";

import React, { useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: "div" | "article";
  className?: string;
  surfaceGlowRadius?: number;
  borderGlowRadius?: number;
}

/**
 * Dark glass surface with pointer-tracking crimson/warm-ivory border
 * and radial surface spotlight via CSS custom properties (zero re-renders).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  as = "div",
  className = "",
  surfaceGlowRadius = 520,
  borderGlowRadius = 380,
  onMouseMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef as React.Ref<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl bg-[#0E0E12]/80 backdrop-blur-sm border border-white/[0.08] transition-colors duration-300 ${className}`.trim()}
      {...rest}
    >
      {/* Pointer-Reactive Subtle Crimson Surface Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(${surfaceGlowRadius}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(220, 38, 38, 0.12), transparent 45%)`,
        }}
      />

      {/* Pointer-Reactive Crimson / Warm Ivory Border Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: "1px",
          background: `radial-gradient(${borderGlowRadius}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(244, 241, 234, 0.32), rgba(220, 38, 38, 0.36) 38%, transparent 70%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
};
