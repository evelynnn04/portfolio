import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Scroll to the #hash target after route changes, or to the top otherwise. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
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
  { label: "Contact", href: "/#contact" },
];

export function MainLayout({ children }: { children: ReactNode }) {
  useScrollOnNavigate();

  return (
    <div className="min-h-screen bg-bg-main text-text-primary selection:bg-rose selection:text-burgundy relative overflow-hidden">
      {/* Soft ambient light */}
      <div className="absolute top-[-15%] right-[-10%] w-[55%] h-[45%] bg-mauve/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[45%] left-[-15%] w-[45%] h-[40%] bg-rose/10 rounded-full blur-[140px] pointer-events-none" />

      <header className="relative z-20 mx-auto max-w-6xl px-4 md:px-6 pt-6">
        <nav className="flex items-center justify-between gap-6 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl pl-6 pr-2 py-2">
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-medium text-text-secondary">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} to={link.href} className="hover:text-heading transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <Link to="/#projects" className="btn-pill !py-1 !pl-5 !gap-3 ml-auto">
            View Work
            <span className="btn-circle !w-8 !h-8">
              <ArrowRight size={14} />
            </span>
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10 flex flex-col gap-6 md:gap-8 relative z-10">
        {children}
      </main>
    </div>
  );
}
