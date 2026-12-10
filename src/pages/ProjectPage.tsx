import { useLayoutEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Globe, Maximize2, Minimize2 } from "lucide-react";
import GithubOriginal from "devicons-react/icons/GithubOriginal";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { projects } from "../data/projects";
import { getTechIcon } from "../utils/techIcons";
import { projectThemeVars } from "../utils/projectTheme";
import { asset, thumb } from "../utils/asset";
import { absoluteAsset, summarize, usePageMeta } from "../utils/pageMeta";

function SubHeading({ children }: { children: string }) {
  return <h2 className="display-title text-3xl md:text-4xl text-heading">{children}</h2>;
}

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);
  const previewImage = project?.photos?.[0] ?? project?.logo;

  usePageMeta(project ? {
    title: `${project.name} | Evelyn Yosiana`,
    description: summarize(project.description),
    path: `project/${project.id}/`,
    image: previewImage ? absoluteAsset(previewImage) : undefined,
  } : { title: "Project not found | Evelyn Yosiana" });
  const container = useRef<HTMLDivElement>(null);

  // Re-color the whole site with a palette taken from this project's image while the page is open.
  useLayoutEffect(() => {
    const vars = id ? projectThemeVars(id) : null;
    if (!vars) return;
    const root = document.documentElement.style;
    for (const [name, value] of Object.entries(vars)) root.setProperty(name, value);
    return () => {
      for (const name of Object.keys(vars)) root.removeProperty(name);
    };
  }, [id]);

  useGSAP(() => {
    if (!container.current) return;
    gsap.fromTo(container.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }, { scope: container, dependencies: [id] });

  if (!project) {
    return (
      <div className="panel-pink flex flex-col items-center justify-center min-h-[50vh] gap-8 p-10 text-center">
        <h2 className="display-title text-5xl text-heading">Project <em>not found.</em></h2>
        <Link to="/" className="btn-pill">
          Back to Home
          <span className="btn-circle"><ArrowLeft size={16} /></span>
        </Link>
      </div>
    );
  }

  const hasFeatures = (project.coreFeatures?.length ?? 0) > 0;
  const hasContributions = (project.contributions?.length ?? 0) > 0;

  return (
    <div ref={container} className="flex flex-col gap-6 md:gap-8 w-full">
      {/* Header panel */}
      <section className="panel-pink p-8 md:p-14 flex flex-col gap-10">
        <Link to="/#projects" className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] uppercase text-text-secondary hover:text-heading transition-colors w-fit group">
          <span className="btn-circle-outline !w-8 !h-8">
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          </span>
          Back to Projects
        </Link>

        <div className="flex flex-col gap-5">
          <div className="eyebrow text-text-secondary">
            <span>{project.duration}</span>
          </div>
          <h1 className="display-title text-5xl md:text-7xl text-heading max-w-4xl">{project.name}</h1>
        </div>

        {project.photos && project.photos.length > 0 && (
          <div className="w-full">
            <ImageGallery
              items={project.photos.map(photo => ({ original: asset(photo), thumbnail: asset(thumb(photo)) }))}
              lazyLoad
              additionalClass="project-gallery"
              showPlayButton={false}
              showBullets={false}
              showIndex={true}
              indexSeparator=" / "
              autoPlay={true}
              slideInterval={5000}
              renderLeftNav={(onClick, disabled) => (
                <button type="button" className="gallery-nav gallery-nav-left" onClick={onClick} disabled={disabled} aria-label="Previous image">
                  <ChevronLeft size={20} />
                </button>
              )}
              renderRightNav={(onClick, disabled) => (
                <button type="button" className="gallery-nav gallery-nav-right" onClick={onClick} disabled={disabled} aria-label="Next image">
                  <ChevronRight size={20} />
                </button>
              )}
              renderFullscreenButton={(onClick, isFullscreen) => (
                <button type="button" className="gallery-fullscreen" onClick={onClick} aria-label={isFullscreen ? "Exit fullscreen" : "View fullscreen"}>
                  {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
              )}
            />
          </div>
        )}

        <p className="text-heading/80 leading-relaxed text-base md:text-lg text-justify hyphens-auto">{project.description}</p>
      </section>

      {/* Details panel: features and contribution */}
      {(hasFeatures || hasContributions) && (
        <section className="panel-pink p-8 md:p-14">
          <div className={`grid grid-cols-1 gap-12 lg:gap-16 ${hasFeatures && hasContributions ? "lg:grid-cols-2" : ""}`}>
            {hasFeatures && (
              <div className="flex flex-col gap-8">
                <SubHeading>Core Features</SubHeading>
                <ul className="flex flex-col gap-3 text-text-secondary text-sm md:text-base leading-relaxed">
                  {project.coreFeatures?.map((feature, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="font-serif italic text-rose-deep/70 shrink-0 w-6">{String(idx + 1).padStart(2, "0")}</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasContributions && (
              <div className="flex flex-col gap-8">
                <SubHeading>My Contribution</SubHeading>
                <ul className="flex flex-col gap-3 text-text-secondary text-sm md:text-base leading-relaxed">
                  {project.contributions?.map((item, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="mt-[8px] md:mt-[10px] w-1.5 h-1.5 rounded-full bg-rose-deep/70 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Tech stack and links panel */}
      <section className="panel-pink p-8 md:p-14 flex flex-col items-center text-center gap-14">
        <div className="flex flex-col items-center gap-8 w-full">
          <SubHeading>Tech Stack</SubHeading>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
            {project.techStack.map(tech => (
              <div key={tech} className="glass-card rounded-2xl w-24 sm:w-28 aspect-square flex flex-col items-center justify-center gap-2.5 p-2 text-text-secondary hover:text-heading hover:-translate-y-1 group" data-tooltip={tech}>
                {getTechIcon(tech)}
                <span className="text-[9px] font-semibold tracking-[0.12em] uppercase text-center leading-tight line-clamp-2">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-col items-center gap-8">
            <SubHeading>Links</SubHeading>
            <div className="flex flex-wrap justify-center gap-4">
              {project.links.map(link => {
                const isGithub = link.title.toLowerCase().includes("github");

                return (
                  <a
                    key={link.title}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill"
                  >
                    {isGithub ? (
                      <GithubOriginal size="18" className="bg-white rounded-full" />
                    ) : (
                      <Globe size={16} />
                    )}
                    {link.title}
                    <span className="btn-circle"><ArrowUpRight size={16} /></span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
