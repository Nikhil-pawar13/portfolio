"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { LaptopMockup } from "@/components/ui/LaptopMockup";
import { Mail, MapPin, Send, Check, Copy, ArrowUpRight, Sparkles, Clock, Compass } from "lucide-react";

export const ContactSection: React.FC = () => {
  const { contact, personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Internship");
  const [inquiryText, setInquiryText] = useState("");

  const email = "nikhilpawar.sw@gmail.com";

  const topics = [
    { label: "Internship", subject: "Internship Opportunity // Nikhil Pawar" },
    { label: "Engineering Project", subject: "Software Engineering Collaboration" },
    { label: "Creative Tech", subject: "Creative Technology Inquiry" },
    { label: "Conversation", subject: "Technical Discussion & Hello" },
  ];

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const currentTopic = topics.find((t) => t.label === selectedTopic);
    const subject = encodeURIComponent(currentTopic ? currentTopic.subject : "Project Inquiry");
    const bodyText = inquiryText.trim()
      ? inquiryText
      : `Hi Nikhil,\n\nI reviewed your FUSION portfolio and would like to connect with you regarding ${selectedTopic.toLowerCase()}.\n\nBest regards,`;
    const body = encodeURIComponent(bodyText);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 px-4 sm:px-8 lg:px-12 bg-[#0B0B0A] border-t border-white/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[350px] bg-[#8C2634]/15 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-[#C3A77D]/6 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* Chapter Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center space-x-3 text-[#C3A77D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
            <span className="text-xs font-sans tracking-[0.25em] font-medium uppercase text-[#C3A77D]">
              CHAPTER 05 &bull; DISPATCH
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl text-[#F1EEE8] tracking-tight font-extrabold uppercase leading-[0.95]">
            LET&apos;S CREATE <br />
            <span className="font-serif italic font-normal text-[#C3A77D] lowercase tracking-normal">
              something meaningful
            </span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#B6B0A7] leading-relaxed font-light pt-2">
            I am currently open to software development internships, engineering roles, and ambitious creative collaborations.
            Whether you have a specific project or wish to explore an idea together, reach out directly.
          </p>
        </div>

        {/* 2-Column Layout: Form & Telemetry Workstation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Dispatch Composer */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-8 sm:p-10 rounded-sm bg-[#141310] border border-white/15 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-sans font-medium tracking-[0.2em] text-[#C3A77D] uppercase flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#C3A77D]" />
                  DIRECT DISPATCH COMPOSER
                </span>
                <span className="text-[11px] font-sans text-[#7A756F]">DIRECT TRANSMISSION</span>
              </div>

              {/* Topic Selector Tabs */}
              <div className="space-y-2">
                <label className="text-[11px] font-sans font-medium tracking-wider text-[#B6B0A7] uppercase block">
                  SELECT INQUIRY CONTEXT:
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setSelectedTopic(t.label)}
                      className={`text-xs font-sans px-3.5 py-1.5 rounded-sm transition-all duration-200 border ${
                        selectedTopic === t.label
                          ? "bg-[#C3A77D] text-[#0B0B0A] font-semibold border-[#C3A77D]"
                          : "bg-[#0B0B0A] text-[#B6B0A7] border-white/10 hover:border-white/20 hover:text-[#F1EEE8]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Message Area */}
              <form onSubmit={handleSendInquiry} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="text-[11px] font-sans font-medium tracking-wider text-[#B6B0A7] uppercase block">
                    PROJECT SUMMARY OR NOTE:
                  </label>
                  <textarea
                    id="message-input"
                    rows={4}
                    value={inquiryText}
                    onChange={(e) => setInquiryText(e.target.value)}
                    placeholder={`Hi Nikhil, I would like to discuss ${selectedTopic.toLowerCase()} opportunities...`}
                    className="w-full bg-[#0B0B0A] border border-white/10 rounded-sm p-4 text-sm font-sans text-[#F1EEE8] placeholder-[#7A756F] focus:outline-none focus:border-[#C3A77D] transition-colors resize-none font-light leading-relaxed"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-6 rounded-sm bg-[#F1EEE8] hover:bg-[#C3A77D] text-[#0B0B0A] font-sans font-bold text-xs tracking-wider uppercase transition-colors shadow-md group"
                  >
                    <span>LAUNCH DIRECT EMAIL</span>
                    <Send className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-center space-x-2 py-3 px-5 rounded-sm bg-[#0B0B0A] hover:bg-[#181613] text-[#F1EEE8] border border-white/15 text-xs font-sans font-medium tracking-wider transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C3A77D]" />
                        <span className="text-[#C3A77D]">EMAIL COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#B6B0A7]" />
                        <span>COPY ADDRESS</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Security & Directness Guarantee */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-sans text-[#7A756F]">
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C3A77D]" />
                  <span>Direct delivery to {email}</span>
                </span>
                <span>Response expected within 24h</span>
              </div>
            </div>

            {/* Verified Channels & Direct Email Display */}
            <div className="space-y-4">
              {/* Prominent Direct Email Display Card */}
              <div className="p-5 sm:p-6 rounded-sm bg-[#141310] border border-white/15 hover:border-[#C3A77D]/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded bg-[#0B0B0A] border border-[#C3A77D]/30 text-[#C3A77D]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[10px] font-sans uppercase tracking-widest text-[#7A756F] font-semibold">
                      DIRECT EMAIL INBOX
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="font-sans font-bold text-base sm:text-lg text-[#F1EEE8] hover:text-[#C3A77D] transition-colors tracking-wide"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center space-x-2 py-2 px-3.5 rounded-sm bg-[#0B0B0A] hover:bg-[#181613] text-[#F1EEE8] border border-white/10 hover:border-[#C3A77D]/40 text-xs font-sans transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C3A77D]" />
                      <span className="text-[#C3A77D] font-medium">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#B6B0A7]" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* Geographic Base & Availability Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-sm bg-[#141310] border border-white/10 flex items-start space-x-4">
                  <div className="p-2.5 rounded bg-[#0B0B0A] border border-[#C3A77D]/30 text-[#C3A77D]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-sans uppercase tracking-wider text-[#7A756F]">
                      GEOGRAPHIC BASE
                    </div>
                    <div className="font-sans font-semibold text-sm text-[#F1EEE8]">
                      Indore, Madhya Pradesh
                    </div>
                    <div className="text-xs font-sans text-[#B6B0A7] font-light">
                      India &bull; UTC+05:30
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-sm bg-[#141310] border border-white/10 flex items-start space-x-4">
                  <div className="p-2.5 rounded bg-[#0B0B0A] border border-[#C3A77D]/30 text-[#C3A77D]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-sans uppercase tracking-wider text-[#7A756F]">
                      AVAILABILITY STATUS
                    </div>
                    <div className="font-sans font-semibold text-sm text-[#F1EEE8]">
                      Open for Summer 2025/2026
                    </div>
                    <div className="text-xs font-sans text-[#C3A77D] font-light">
                      Internships &bull; Collaborations
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Studio Hardware Telemetry Frame */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-sm bg-[#141310] border border-white/15 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-sans font-medium tracking-[0.2em] text-[#C3A77D] uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#C3A77D]" />
                  WORKSTATION &amp; LIVE DEMO
                </span>
                <span className="text-[10px] font-sans px-2.5 py-0.5 rounded-full bg-[#0B0B0A] border border-white/10 text-[#C3A77D]">
                  ACTIVE
                </span>
              </div>

              {/* Hardware Mockup Display */}
              <div className="py-2">
                <LaptopMockup />
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="font-display text-lg text-[#F1EEE8] font-bold uppercase tracking-tight">
                  THE INFINITE MUSEUM ENGINE
                </h4>
                <p className="font-sans text-xs text-[#B6B0A7] leading-relaxed font-light">
                  A live demonstration of interactive graph topologies and client-side audio rendering.
                  Engineered in React 19, Cytoscape.js, and modern Web Audio APIs.
                </p>
              </div>

              {/* Telemetry Spec List */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-sans">
                <div className="flex items-center justify-between text-[#B6B0A7]">
                  <span className="text-[#7A756F]">Repository Framework:</span>
                  <span className="text-[#F1EEE8] font-medium">Next.js 16 App Router</span>
                </div>
                <div className="flex items-center justify-between text-[#B6B0A7]">
                  <span className="text-[#7A756F]">Render Target:</span>
                  <span className="text-[#F1EEE8] font-medium">Responsive Web &bull; All Viewports</span>
                </div>
                <div className="flex items-center justify-between text-[#B6B0A7]">
                  <span className="text-[#7A756F]">Academic Institution:</span>
                  <span className="text-[#C3A77D] font-medium">Oriental University, Indore</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
