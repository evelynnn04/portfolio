import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";

// Project pages (and their image gallery) load separately, so the home page downloads less.
const loadProjectPage = () => import("./pages/ProjectPage");
const ProjectPage = lazy(() => loadProjectPage().then((m) => ({ default: m.ProjectPage })));

/** Fetch the project page code once the browser is idle, so opening a project feels instant. */
function usePreloadProjectPage() {
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(() => void loadProjectPage());
  }, []);
}

function App() {
  usePreloadProjectPage();

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MainLayout>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/project/:id" element={<ProjectPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
