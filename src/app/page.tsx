import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSkillsSection } from "@/components/sections/EducationSkillsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AmbientLighting } from "@/components/ui/AmbientLighting";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0B0B0A] text-[#F1EEE8] selection:bg-[#C3A77D] selection:text-[#0B0B0A] bg-grain font-sans">
      {/* Desktop subtle ambient pointer lighting */}
      <AmbientLighting />

      {/* Persistent Chapter Header Navigation */}
      <Header />

      {/* Main Editorial Narrative Stream */}
      <main id="main-content" className="relative z-10 flex flex-col">
        {/* CHAPTER 00: FUSION // THE OPENING EXHIBITION */}
        <HeroSection />

        {/* CHAPTER 01: SELECTED WORKS // ARCHITECTURAL EXHIBITS */}
        <ProjectsSection />

        {/* CHAPTER 02: THE PERSON // ACADEMIC FORMATION & DISCIPLINES */}
        <EducationSkillsSection />

        {/* CHAPTER 03: METHODOLOGY // HOW I BUILD */}
        <ProcessSection />

        {/* CHAPTER 04: ETHOS // PERSONAL PHILOSOPHY */}
        <StatementSection />

        {/* CHAPTER 05: DISPATCH // WORKSTATION & COLLABORATION */}
        <ContactSection />
      </main>

      {/* Colophon & Navigation Footer */}
      <Footer />
    </div>
  );
}
