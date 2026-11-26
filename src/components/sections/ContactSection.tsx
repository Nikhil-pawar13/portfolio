"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  Copy,
  Check,
  Send,
  MapPin,
  FileText,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal, ScrollRevealItem } from "@/components/ui/ScrollReveal";

type SubmitState =
  | { status: "idle"; message: "" }
  | { status: "submitting"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export const ContactSection: React.FC = () => {
  const { contact, personal } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint) {
      setSubmitState({
        status: "error",
        message: `Form delivery endpoint is not configured yet. Please email directly at ${contact.email} or use the Copy Email button.`,
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "Sending message..." });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          subject: `Portfolio Inquiry from ${name.trim()}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      setName("");
      setSenderEmail("");
      setMessage("");
      setSubmitState({
        status: "success",
        message: "Message sent! Thank you for reaching out — I will respond shortly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Unable to send via form right now. Please write directly to ${contact.email}.`,
      });
    }
  };

  const copyEmail = async () => {
    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(contact.email);
        setCopyState("copied");
        setTimeout(() => setCopyState("idle"), 2500);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = contact.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copiedOk = document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopyState(copiedOk ? "copied" : "error");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-12 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="03 // CONTACT"
          title={contact.heading}
          subtitle={contact.subheading}
        />

        {/* 2-Column Layout: Contact Form + Direct Channels Card */}
        <ScrollReveal
          staggerChildren={0.1}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left: Form Handler */}
          <ScrollRevealItem className="lg:col-span-7 flex">
            <SpotlightCard className="p-6 sm:p-8 lg:p-10 w-full flex flex-col justify-between">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-semibold tracking-[0.14em] text-zinc-400 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-11 w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 text-sm sm:text-[15px] font-sans text-[#F4F1EA] placeholder:text-zinc-500 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/15 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-semibold tracking-[0.14em] text-zinc-400 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-11 w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 text-sm sm:text-[15px] font-sans text-[#F4F1EA] placeholder:text-zinc-500 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/15 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-semibold tracking-[0.14em] text-zinc-400 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the internship role, team, or project..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-lg p-4 text-sm sm:text-[15px] font-sans text-[#F4F1EA] placeholder:text-zinc-500 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/15 transition-all resize-none leading-relaxed"
                  />
                </div>

                <div className="pt-1">
                  <MagneticButton className="w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={submitState.status === "submitting"}
                      className="group/send w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-lg bg-[#F4F1EA] hover:bg-white disabled:opacity-60 text-zinc-950 font-sans font-medium text-sm tracking-wide transition-all duration-200 shadow-sm hover:shadow-[0_0_24px_rgba(220,38,38,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                    >
                      <span>
                        {submitState.status === "submitting"
                          ? "Sending..."
                          : submitState.status === "success"
                            ? "Sent ✓"
                            : "Send Message"}
                      </span>
                      {submitState.status === "submitting" ? (
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : submitState.status === "success" ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Send
                          className="w-4 h-4 transition-transform duration-200 group-hover/send:translate-x-0.5 group-hover/send:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </MagneticButton>
                </div>

                {submitState.status !== "idle" && (
                  <p
                    role="status"
                    className={`text-sm font-sans rounded-lg p-3.5 border leading-relaxed ${
                      submitState.status === "success"
                        ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300"
                        : submitState.status === "error"
                          ? "bg-red-500/10 border-red-500/30 text-zinc-200"
                          : "bg-white/[0.03] border-white/10 text-[#F4F1EA]"
                    }`}
                  >
                    {submitState.message}
                  </p>
                )}
              </form>
            </SpotlightCard>
          </ScrollRevealItem>

          {/* Right: Direct Contact & Social Links Card */}
          <ScrollRevealItem className="lg:col-span-5 flex">
            <SpotlightCard className="p-6 sm:p-8 lg:p-10 w-full flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="border-b border-white/[0.08] pb-4">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-red-400/80 uppercase">
                    Direct Contact &amp; Links
                  </h3>
                </div>

                {/* Visible Email + Animated Copy Email Button */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                    <Mail
                      className="w-3.5 h-3.5 text-red-400/90"
                      aria-hidden="true"
                    />
                    <span>Direct Email</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-sans font-semibold text-sm sm:text-[15px] text-[#F4F1EA] hover:text-red-400 transition-colors break-all rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                    >
                      {contact.email}
                    </a>

                    <button
                      type="button"
                      data-testid="copy-address-btn"
                      onClick={copyEmail}
                      className="inline-flex items-center justify-center min-w-[108px] h-9 px-3.5 rounded-lg bg-[#0E0E12] hover:bg-white/[0.08] text-[#F4F1EA] border border-white/15 hover:border-red-500/45 text-xs font-sans font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copyState === "copied" ? (
                          <motion.span
                            key="copied"
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: 4 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, y: -4 }
                            }
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-1.5 text-emerald-300"
                          >
                            <span>Copied!</span>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </motion.span>
                        ) : copyState === "error" ? (
                          <motion.span
                            key="error"
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: 4 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, y: -4 }
                            }
                            transition={{ duration: 0.15 }}
                            className="text-red-300"
                          >
                            Copy Failed
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: 4 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, y: -4 }
                            }
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Copy
                              className="w-3.5 h-3.5 text-zinc-400"
                              aria-hidden="true"
                            />
                            <span>Copy Email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>

                {/* Clickable Profile Links: GitHub, LinkedIn, Resume */}
                <div className="space-y-3">
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-red-500/40 hover:bg-white/[0.05] transition-all flex items-center justify-between gap-3 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <GitHubIcon className="w-4 h-4 text-red-400/90 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-sans text-sm font-medium text-[#F4F1EA] group-hover/link:text-white transition-colors">
                          GitHub
                        </div>
                        <div className="font-mono text-xs text-[#A1A1AA] truncate">
                          {contact.githubDisplay}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover/link:text-red-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-red-500/40 hover:bg-white/[0.05] transition-all flex items-center justify-between gap-3 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <LinkedInIcon className="w-4 h-4 text-red-400/90 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-sans text-sm font-medium text-[#F4F1EA] group-hover/link:text-white transition-colors">
                          LinkedIn
                        </div>
                        <div className="font-mono text-xs text-[#A1A1AA] truncate">
                          {contact.linkedinDisplay}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover/link:text-red-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={contact.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-red-500/40 hover:bg-white/[0.05] transition-all flex items-center justify-between gap-3 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <FileText
                        className="w-4 h-4 text-red-400/90 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="font-sans text-sm font-medium text-[#F4F1EA] group-hover/link:text-white transition-colors">
                          Resume / CV (PDF)
                        </div>
                        <div className="font-mono text-xs text-[#A1A1AA] truncate">
                          /resume.pdf
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover/link:text-red-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Clean Single-Line Location & Availability Pills */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-400 whitespace-nowrap">
                  <MapPin
                    className="w-3.5 h-3.5 text-red-400/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Indore, India &bull; IST</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-mono text-red-300 whitespace-nowrap">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{personal.shortAvailability}</span>
                </span>
              </div>
            </SpotlightCard>
          </ScrollRevealItem>
        </ScrollReveal>
      </div>
    </section>
  );
};
