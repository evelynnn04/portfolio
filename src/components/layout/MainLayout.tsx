import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { takeOpenedProject } from "../../utils/projectListMemory";

// The browser's own scroll restoration on Back would fight the scrolling below (it restores late,
// after the page has re-rendered), so the site handles it itself.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

/**
 * After route changes: coming back to the home page from a project returns to that project's
 * card; otherwise scroll to the #hash target, or to the top.
 */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === "/") {
      const opened = takeOpenedProject();
      const card = opened && (!hash || hash === "#projects")
        ? document.querySelector(`[data-project-id="${CSS.escape(opened)}"]`)
        : null;
      if (card) {
        card.scrollIntoView({ block: "center", behavior: "instant" });
        return;
      }
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
}

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Publications", href: "/#publications" },
  { label: "Awards", href: "/#awards" },
  { label: "Tech Stack", href: "/#tech-stack" },
];

export function MainLayout({ children }: { children: ReactNode }) {
  useScrollOnNavigate();

  return (
    <div className="min-h-screen bg-bg-main transition-colors duration-700 text-text-primary selection:bg-rose selection:text-burgundy relative overflow-hidden">
      {/* Soft translucent light that drifts slowly behind the page; stays put while scrolling */}
      <div className="ambient" aria-hidden="true">
        <span className="ambient-blob ambient-blob-1" />
        <span className="ambient-blob ambient-blob-2" />
        <span className="ambient-blob ambient-blob-3" />
      </div>

      <header className="relative z-20 mx-auto max-w-6xl px-4 md:px-6 pt-6">
        <nav className="flex items-center justify-center rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl px-6 py-3.5">
          <div className="flex items-center gap-5 md:gap-6 xl:gap-8 text-xs font-medium text-text-secondary whitespace-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} to={link.href} className="hover:text-heading transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10 flex flex-col gap-6 md:gap-8 relative z-10">
        {children}
      </main>
    </div>
  );
}
