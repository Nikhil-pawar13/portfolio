# Nikhil Pawar — Software Engineering Portfolio

Personal software engineering portfolio built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, and Tailwind CSS 4.

## Features
- **Hero & Identity:** Unified obsidian & champagne gold visual palette with studio portrait, direct actions (`View Projects`, `Download Resume`), and direct social/email links.
- **Selected Works (`#projects`):** Product showcase for **StudyOS**, **Moss**, **TabPulse** (Chrome Extension), and **The Infinite Museum** with real screenshots, standardized tech stacks, Live Demo, and GitHub links.
- **Background & Technical Stack (`#about`):** Education details (`Oriental University, Indore`, `2023–2027`) paired with categorized Languages/Core CS, Frontend, and Backend/Data tools.
- **Contact (`#contact`):** Form handler configured via `NEXT_PUBLIC_FORM_ENDPOINT` alongside direct email copy and social/resume links.

## Local Development
```bash
npm install
npm run dev
```

## Optional Contact Form Configuration
Set `NEXT_PUBLIC_FORM_ENDPOINT` (Web3Forms / Formspree / Resend endpoint) in `.env.local` or deployment environment variables to enable direct web form delivery.

## Verification Scripts
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run test:e2e
```
