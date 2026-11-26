import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSkillsSection } from "@/components/sections/EducationSkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export default function Home() {
  return (
    <div className="relative min-h-screen text-[#F4F1EA] font-sans">
      <ScrollProgressBar />
      <AmbientBackground />
      <Header />

      <main id="main-content" className="relative z-10 flex flex-col">
        <HeroSection />
        <ProjectsSection />
        <EducationSkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
