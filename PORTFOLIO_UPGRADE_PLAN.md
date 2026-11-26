# Portfolio Upgrade Plan

This document tracks the 4-phase upgrade of the Next.js portfolio. Each phase is executed sequentially and verified before moving to the next.

---

## Phase 1 — Foundation, Typography, Reactive Crimson Background & Navbar
- [x] Unify color system: Deep Obsidian (`#07070A`), Surface (`#0E0E12`), Border (`rgba(255,255,255,0.08)`), Primary Text/CTA (`#F4F1EA` warm ivory), Muted Text (`#A1A1AA`), Primary Chromatic Accent (Crimson `#DC2626` / `#991B1B` for subtle glows, active indicators, and interactive highlights). Remove clashing beige/gold CTA fills.
- [x] Fix global typography & spacing: Remove crushed `tracking-tight` on body copy, enforce `leading-relaxed` (`1.65–1.75`) on paragraphs, standardize uppercase eyebrow labels (`01 // PROJECTS`, `02 // ABOUT & STACK`, `03 // CONTACT`), and apply generous vertical section rhythm (`py-24 md:py-32`).
- [x] Create consistent `SectionHeader` component enforcing `0X // SECTION NAME` (`text-xs tracking-[0.2em] text-red-400/80`), large heading (`mb-3`), and muted subtitle (`mb-12`).
- [x] Build a lightweight, GPU-accelerated `AmbientBackground` component: subtle dark crimson atmospheric lighting (2 slow-drifting radial orbs, pointer-reactive spotlight glow via `useMotionValue` + `useSpring` respecting touch & `prefers-reduced-motion`, and ultra-subtle SVG noise/grain overlay).
- [x] Fix Navbar: 3-zone balanced grid (`grid-cols-[1fr_auto_1fr]` on desktop), `NIKHIL PAWAR` left wordmark, glassmorphic center pill (`01 PROJECTS`, `02 ABOUT`, `03 CONTACT`) with Framer Motion `layoutId="activeNavPill"` sliding active pill synced to scroll position, and restore right-side `RESUME ↗` CTA button.
- [x] Verify Phase 1 with TypeScript/build check (`npm run build` / `tsc --noEmit`).

## Phase 2 — Cinematic Hero Restoration & Motion
- [x] Restore the iconic centered crimson `FUSION` display typography + red rim-lit portrait centerpiece, seamlessly feathered into the dark background (no floating name box over the shirt).
- [x] Integrate the upgraded engineering copy, `Open to Software Engineering Internships` badge, `View Projects` & `Download Resume ↗` CTAs, and GitHub/LinkedIn/Email icons in a balanced editorial layout below/around the centerpiece.
- [x] Add choreographed Hero entrance animations + subtle scroll-linked parallax between `FUSION` text and the portrait.

## Phase 3 — Selected Works Rebuild (Real Screenshots, Spacing & Card Micro-Interactions)
- [x] Restore real project visual frames (`aspect-video`) for `StudyOS`, `Moss`, `The Infinite Museum`, and `TabPulse` using `public/images/studyos.png`, `moss.png`, `infinite-museum.png`, and `tabpulse.png` (with a clean styled fallback if an image is missing).
- [x] Replace the flat full-width text strips with a structured split media-and-content showcase layout.
- [x] Fix all internal spacing between category label, title, description, styled bullet list, tech pills, and well-proportioned `Live Demo ↗` / `GitHub ↗` buttons.
- [x] Add pointer-reactive subtle crimson/ivory border spotlight sheen and smooth image zoom on hover.

## Phase 4 — About, Contact Polish & Site-Wide Premium Motion System
- [x] Fix `About Me` typography spacing, balance `Technical Stack` cards with cursor-tracking spotlight borders, and polish `Education` card spacing.
- [x] Fix `Contact` section: unify `03 // CONTACT` eyebrow, replace the squashed `SEND MESSAGE` button with a properly sized `h-11` interactive button, display full handles/links cleanly, and fix location/status metadata wrapping.
- [x] Implement site-wide Apple/Linear-grade Framer Motion choreography (`[0.22, 1, 0.36, 1]` easing, staggered scroll reveals, magnetic CTA hover, `prefers-reduced-motion` support) and verify zero console/TypeScript errors.

---

## Modified Files Log
### Phase 1
- `PORTFOLIO_UPGRADE_PLAN.md` (created)
- `package.json`, `package-lock.json` (installed `framer-motion`)
- `src/app/globals.css` (unified obsidian/ivory/crimson tokens, typography baseline, GPU orb drift keyframes)
- `src/app/layout.tsx` (updated viewport `themeColor` and body obsidian/ivory/crimson theme classes)
- `src/app/page.tsx` (mounted `AmbientBackground`, removed opaque wrapper background)
- `src/components/ui/SectionHeader.tsx` (created standardized `0X // SECTION NAME` section header)
- `src/components/ui/AmbientBackground.tsx` (created fixed `-z-10` crimson orbs + cursor spotlight + SVG grain)
- `src/components/ui/AmbientLighting.tsx` (removed)
- `src/components/layout/Header.tsx` (3-zone grid, glassmorphic pill nav with `layoutId="activeNavPill"`, restored warm ivory `RESUME ↗` CTA)
- `src/components/layout/Footer.tsx` (aligned borders and obsidian/ivory/crimson colors)
- `src/components/sections/HeroSection.tsx` (removed opaque background so `AmbientBackground` shows through)
- `src/components/sections/ProjectsSection.tsx` (adopted `SectionHeader`, `py-24 md:py-32`, transparent background)
- `src/components/sections/EducationSkillsSection.tsx` (adopted `SectionHeader`, `py-24 md:py-32`, transparent background)
- `src/components/sections/ContactSection.tsx` (adopted `SectionHeader`, `py-24 md:py-32`, transparent background)

### Phase 2
- `src/app/globals.css` (updated `.portrait-mask` bottom fade mask to 68% -> transparent)
- `src/components/sections/HeroSection.tsx` (restored crimson `FUSION` centerpiece + `/images/profile-rim.webp` portrait, 2-column bottom editorial bar with status pill, CTAs, and social links, Framer Motion entrance & scroll-linked parallax with `useReducedMotion` fallback)
- `PORTFOLIO_UPGRADE_PLAN.md` (checked off Phase 2 and logged Phase 2 files)

### Phase 3
- `public/images/tabpulse.png` (added from `public/images/extension.png` for TabPulse showcase)
- `src/data/projects.ts` (ordered StudyOS, Moss, The Infinite Museum, TabPulse; added `/images/tabpulse.png` and 2 concise technical bullets per project)
- `src/components/ui/ProjectCard.tsx` (created split showcase card with browser bezel, `aspect-video` `next/image` + `onError` fallback, pointer-reactive crimson/ivory spotlight border & surface glow, hover image zoom, and Framer Motion scroll reveal)
- `src/components/sections/ProjectsSection.tsx` (rebuilt `#projects` as stacked split showcase cards)
- `PORTFOLIO_UPGRADE_PLAN.md` (checked off Phase 3 and logged Phase 3 files)

### Phase 4
- `src/lib/useHasFinePointer.ts` (added `useSyncExternalStore`-based fine-pointer detection hook)
- `src/components/ui/MagneticButton.tsx` (created cursor-pull magnetic CTA wrapper, disabled on touch & `prefers-reduced-motion`)
- `src/components/ui/ScrollReveal.tsx` (created `[0.22, 1, 0.36, 1]` scroll reveal and stagger item components)
- `src/components/ui/SpotlightCard.tsx` (created shared cursor-tracking crimson/ivory spotlight border & surface glow card)
- `src/components/ui/ScrollProgressBar.tsx` (created fixed `2px` top crimson scroll-progress bar)
- `src/components/ui/AmbientBackground.tsx` (refactored pointer check to `useHasFinePointer` + motion value opacity for clean React 19 lint compliance)
- `src/components/ui/ProjectCard.tsx` (reused `SpotlightCard`, fixed JSX `//` literal, eager-loaded local project images)
- `src/components/sections/HeroSection.tsx` (wrapped `View Projects` CTA in `MagneticButton`)
- `src/components/layout/Header.tsx` (wrapped desktop `RESUME ↗` CTA in `MagneticButton`, preserved `< 768px` hidden rule)
- `src/components/sections/EducationSkillsSection.tsx` (polished About typography, Education spacing, spotlight Technical Stack cards, balanced skill pill rows, and staggered reveals)
- `src/components/sections/ContactSection.tsx` (upgraded `h-11` inputs & magnetic `Send Message` button, animated `Copy Email` feedback, full handle subtitles, single-line Location/Availability pills)
- `src/components/layout/Footer.tsx` (added faint centered crimson top hairline accent `via-red-500/30`)
- `src/app/page.tsx` (mounted `ScrollProgressBar`)
- `src/app/opengraph-image.tsx` (updated OG image palette to obsidian/ivory/crimson)
- `PORTFOLIO_UPGRADE_PLAN.md` (checked off Phase 4 and logged Phase 4 files)
