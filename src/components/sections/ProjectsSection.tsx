"use client";

import { Container } from "@/components/layout/Container";
import { FeaturedProjectsShowcase } from "@/components/projects/FeaturedProjectsShowcase";
import { ProjectsCtaBar } from "@/components/projects/ProjectsCtaBar";
import { getFeaturedProjects, getAllProjects } from "@/data/projects";

export function ProjectsSection() {
  const featuredProjects = getFeaturedProjects();
  const totalProjects = getAllProjects().length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-[#0b0b0c] pb-16 md:pb-20"
    >
      <FeaturedProjectsShowcase projects={featuredProjects} />

      <Container className="relative z-10 mt-4 lg:mt-8">
        <ProjectsCtaBar totalProjects={totalProjects} />
      </Container>
    </section>
  );
}
