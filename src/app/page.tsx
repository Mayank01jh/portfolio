import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutTimelineSection } from "@/components/AboutTimelineSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactSection } from "@/components/ContactSection";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <HeroSection featuredCount={featuredProjects.length} />
      <AboutTimelineSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificatesSection />
      <ContactSection />
    </>
  );
}
