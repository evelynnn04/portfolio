import { HeroSection } from "../components/sections/HeroSection";
import { PassionsSection } from "../components/sections/PassionsSection";
import { TechStackSection } from "../components/sections/TechStackSection";
import { ExperiencesSection } from "../components/sections/ExperiencesSection";
import { EducationSection } from "../components/sections/EducationSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { ContactSection } from "../components/sections/ContactSection";
import { PublicationsSection } from "../components/sections/PublicationsSection";
import { AwardsSection } from "../components/sections/AwardsSection";
import { usePageMeta } from "../utils/pageMeta";

export function HomePage() {
  usePageMeta();

  return (
    <>
      <HeroSection />
      <PassionsSection />
      <EducationSection />
      <ExperiencesSection />
      <ProjectsSection />
      <PublicationsSection />
      <AwardsSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
