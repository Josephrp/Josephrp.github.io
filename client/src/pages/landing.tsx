import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { DemosSection } from "@/components/sections/demos";
import { ProjectsSection } from "@/components/sections/projects";
import { ExperienceSection } from "@/components/sections/experience";
import { ExpertiseSection } from "@/components/sections/expertise";
import { PublicationsSection } from "@/components/sections/publications";
import { FooterSection } from "@/components/sections/footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 flex-wrap h-14">
          <a href="#top" className="font-semibold text-sm tracking-tight shrink-0" data-testid="link-home">
            <span className="text-primary">tonic</span>
            <span className="text-muted-foreground">.ai</span>
          </a>
          <div className="hidden sm:flex items-center gap-6 flex-wrap">
            <a href="#demos" className="text-sm text-muted-foreground" data-testid="link-nav-demos">Demos</a>
            <a href="#projects" className="text-sm text-muted-foreground" data-testid="link-nav-projects">Projects</a>
            <a href="#experience" className="text-sm text-muted-foreground" data-testid="link-nav-experience">Experience</a>
            <a href="#publications" className="text-sm text-muted-foreground" data-testid="link-nav-publications">Publications</a>
          </div>
          <ThemeToggle />
        </div>
      </nav>

      <main id="top">
        <HeroSection />
        <StatsSection />
        <DemosSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ExperienceSection />
        <PublicationsSection />
        <FooterSection />
      </main>
    </div>
  );
}
