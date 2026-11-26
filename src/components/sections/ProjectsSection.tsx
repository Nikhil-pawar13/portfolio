import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-12 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="01 // PROJECTS"
          title="Selected Works"
          subtitle="Deployed web applications, interactive tools, and browser extensions."
        />

        {/* Split Showcase Card Stack */}
        <div className="space-y-8 lg:space-y-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
