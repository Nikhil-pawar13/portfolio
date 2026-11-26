import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/**
 * Standardized editorial section header with uppercase crimson eyebrow,
 * display heading, and muted subtitle.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  className = "",
}) => {
  return (
    <div className={`max-w-2xl ${className}`.trim()}>
      <div className="flex items-center gap-2.5 mb-3">
        <span
          className="h-1.5 w-1.5 rounded-full bg-red-500/80 shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-red-400/80">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`heading-display text-3xl sm:text-5xl text-[#F4F1EA] ${
          subtitle ? "mb-3" : "mb-12"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p className="font-sans text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed mb-12">
          {subtitle}
        </p>
      )}
    </div>
  );
};
