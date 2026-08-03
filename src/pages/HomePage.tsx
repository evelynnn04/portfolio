import { HeroSection } from "../components/sections/HeroSection";
import { PassionsSection } from "../components/sections/PassionsSection";
import { TechStackSection } from "../components/sections/TechStackSection";
import { ExperiencesSection } from "../components/sections/ExperiencesSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PassionsSection />
      <ProjectsSection />
      <TechStackSection />
      <ExperiencesSection />
    </>
  );
}
