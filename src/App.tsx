import { MainLayout } from "./components/layout/MainLayout";
import { HeroSection } from "./components/sections/HeroSection";
import { PassionsSection } from "./components/sections/PassionsSection";
import { TechStackSection } from "./components/sections/TechStackSection";
import { ExperiencesSection } from "./components/sections/ExperiencesSection";

function App() {
  return (
    <MainLayout>
      <HeroSection />
      <PassionsSection />
      <TechStackSection />
      <ExperiencesSection />
    </MainLayout>
  );
}

export default App;
