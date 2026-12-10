import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../../data/projects";
import { SectionHeader } from "../ui/SectionHeader";
import { asset, thumb } from "../../utils/asset";
import { revealOnScroll } from "../../utils/scrollReveal";
import { rememberOpenedProject, savedVisibleCount, saveVisibleCount } from "../../utils/projectListMemory";

gsap.registerPlugin(ScrollTrigger);

/** Projects shown at first: two rows of three. */
const INITIAL_COUNT = 6;

/** How many more projects each "Show more" click reveals. */
const PAGE_SIZE = 6;

/** Easing for the button arrow: quick start, long gentle settle. */
const EASE_OUT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/project/${project.id}/`}
      onClick={() => rememberOpenedProject(project.id)}
      className="block group h-full"
    >
      <div className="project-card glass-card rounded-3xl p-3 flex flex-col h-full group-hover:-translate-y-1.5">
        {project.logo ? (
          <div className="h-44 flex items-center justify-center">
            <img
              src={asset(thumb(project.logo))}
              alt={`${project.name} logo`}
              loading="lazy"
              decoding="async"
              className="max-h-28 max-w-[60%] object-contain transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ) : (
        <div className="h-44 rounded-[1.25rem] overflow-hidden relative bg-gradient-to-br from-mauve/20 to-rose/10">
          {project.photos && project.photos.length > 0 ? (
            <img
              src={asset(thumb(project.photos[0]))}
              loading="lazy"
              decoding="async"
              alt={project.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-3xl text-heading/40">{project.name.charAt(0)}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy/10 to-transparent" />
        </div>
        )}

        <div className="px-3 pt-5 pb-3 flex flex-col flex-grow gap-3">
          <h3 className="font-serif text-xl leading-snug text-heading">{project.name}</h3>
          <p className="text-text-secondary text-xs leading-relaxed line-clamp-2">{project.description}</p>

          <div className="mt-auto pt-4 flex items-end justify-between gap-3">
            <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-rose-deep leading-relaxed">
              {project.techStack.slice(0, 3).join(" · ")}
              {project.techStack.length > 3 && (
                <span className="text-text-secondary"> +{project.techStack.length - 3}</span>
              )}
            </p>
            <span className="btn-circle-outline">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ProjectsSection() {
  const container = useRef<HTMLElement>(null);
  const gridWrap = useRef<HTMLDivElement>(null);
  // Start as expanded as the list was before opening a project, so coming back keeps your place.
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(projects.length, Math.max(INITIAL_COUNT, savedVisibleCount() ?? INITIAL_COUNT))
  );
  // Set by showMore just before the next render, so the layout effect can animate from the old height.
  const expandFrom = useRef<{ height: number; count: number } | null>(null);
  const animating = useRef(false);

  const total = projects.length;
  const remaining = total - visibleCount;
  const isExpanded = visibleCount > INITIAL_COUNT;

  useEffect(() => saveVisibleCount(visibleCount), [visibleCount]);

  const motionScale = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1);

  const showMore = () => {
    if (animating.current || !gridWrap.current || remaining <= 0) return;
    expandFrom.current = { height: gridWrap.current.offsetHeight, count: visibleCount };
    setVisibleCount((count) => Math.min(count + PAGE_SIZE, total));
  };

  // Expanding: ease the wrapper from its old height to the new one while the new cards fade up in turn.
  useLayoutEffect(() => {
    const wrap = gridWrap.current;
    const from = expandFrom.current;
    if (!wrap || !from) return;
    expandFrom.current = null;

    const m = motionScale();
    const newItems = gsap.utils.toArray<HTMLElement>(".project-item", wrap).slice(from.count);
    animating.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(wrap, { clearProps: "height,overflow" });
        animating.current = false;
        ScrollTrigger.refresh();
      },
    });
    tl.fromTo(wrap,
      { height: from.height, overflow: "hidden" },
      { height: wrap.scrollHeight, duration: 1 * m, ease: "power3.inOut" }
    ).fromTo(newItems,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.8 * m, ease: "power3.out", stagger: 0.07 * m },
      0.15 * m
    );
    return () => {
      tl.kill();
      gsap.set(wrap, { clearProps: "height,overflow" });
      gsap.set(newItems, { clearProps: "opacity,transform" });
      animating.current = false;
    };
  }, [visibleCount]);

  // Collapsing: fade the extra cards, fold the wrapper back to the first rows, and scroll by the same
  // amount at the same pace so the button stays put on screen; unmount the extra cards at the end.
  const showLess = () => {
    const wrap = gridWrap.current;
    if (animating.current || !wrap || !isExpanded) return;
    const items = gsap.utils.toArray<HTMLElement>(".project-item", wrap);
    const lastKept = items[INITIAL_COUNT - 1];
    const from = wrap.offsetHeight;
    const to = lastKept.offsetTop + lastKept.offsetHeight;
    const scroll = { y: window.scrollY };
    const scrollTarget = Math.max(0, window.scrollY - (from - to));

    const m = motionScale();
    animating.current = true;
    gsap.timeline({
      onComplete: () => {
        flushSync(() => setVisibleCount(INITIAL_COUNT));
        gsap.set(wrap, { clearProps: "height,overflow" });
        animating.current = false;
        ScrollTrigger.refresh();
      },
    })
      .to(items.slice(INITIAL_COUNT), { opacity: 0, y: 16, duration: 0.4 * m, ease: "power2.in", stagger: 0.015 * m }, 0)
      .fromTo(wrap, { height: from, overflow: "hidden" }, { height: to, duration: 1 * m, ease: "power3.inOut" }, 0.1 * m)
      .to(scroll, {
        y: scrollTarget,
        duration: 1 * m,
        ease: "power3.inOut",
        onUpdate: () => window.scrollTo({ top: scroll.y, behavior: "instant" }),
      }, 0.1 * m);
  };

  useGSAP(() => {
    const tl = revealOnScroll(container.current);

    tl.fromTo(".projects-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".project-card",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.1 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="projects"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 flex flex-col gap-14 scroll-mt-6 [overflow-anchor:none]"
    >
      <div className="projects-title flex flex-col items-center text-center gap-6">
        <SectionHeader title="Things I've" italic="built." singleLine />
      </div>

      <div ref={gridWrap} id="project-grid" className="relative w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 w-full">
          {projects.slice(0, visibleCount).map((project) => (
            <div key={project.id} className="project-item h-full" data-project-id={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {total > INITIAL_COUNT && (
        <div className="flex flex-col items-center gap-3 self-center">
          <button
            type="button"
            onClick={remaining > 0 ? showMore : showLess}
            aria-controls="project-grid"
            className="btn-pill cursor-pointer"
          >
            {remaining > 0 ? `Show ${Math.min(PAGE_SIZE, remaining)} More` : "Show Less"}
            <span className="btn-circle">
              <ArrowRight size={16} className={`transition-transform duration-500 ${EASE_OUT} ${remaining > 0 ? "rotate-90" : "-rotate-90"}`} />
            </span>
          </button>
          <p className="text-[11px] tracking-[0.12em] uppercase text-text-secondary">
            Showing {visibleCount} of {total}
            {isExpanded && remaining > 0 && (
              <>
                {" · "}
                <button type="button" onClick={showLess} className="cursor-pointer underline underline-offset-4 decoration-rose-deep/40 hover:text-rose-deep transition-colors">
                  Show less
                </button>
              </>
            )}
          </p>
        </div>
      )}
    </section>
  );
}
