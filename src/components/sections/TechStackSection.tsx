import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../../data/projects";
import { getTechIcon } from "../../utils/techIcons";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

// Display order of categories and the tech names that belong to each (matched case-insensitively).
// Anything used in a project but not listed here falls into "Other".
const TECH_GROUPS: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "Go", "Ruby", "PHP", "C++", "C", "C#", "Prolog", "HTML", "CSS", "Dart"] },
  { label: "Web, Mobile & Desktop", items: ["React", "Next.js", "Vue", "Tailwind CSS", "Node.js", "Express", "FastAPI", "REST API", "WebSocket", "MapLibre GL JS", "Three.js", "Flutter", "Flet", "Flask", "Chrome Extensions", ".NET", "Swing"] },
  { label: "Databases", items: ["PostgreSQL", "SQLite", "MongoDB", "Prisma", "ChromaDB", "PostGIS", "DuckDB", "Neo4j"] },
  { label: "AI & Data Science", items: ["PyTorch", "Scikit-learn", "XGBoost", "TensorFlow", "NumPy", "SciPy", "Pandas", "Matplotlib", "Seaborn", "Librosa", "Hugging Face Transformers", "Gemini", "Jupyter", "OpenCV", "MediaPipe", "Segment Anything (SAM)", "Sentence Transformers", "RapidFuzz", "Azure AI Document Intelligence", "Groq", "Claude API"] },
  { label: "Parallel Computing & Graphics", items: ["CUDA", "OpenMP", "MPI", "OpenGL"] },
  { label: "MLOps", items: ["MLflow", "Feast", "Great Expectations", "Evidently AI", "Apache Kafka"] },
  { label: "DevOps & Cloud", items: ["Git", "Docker", "K3s", "Kubernetes", "GitHub Actions", "Grafana", "Prometheus", "NGINX", "Azure", "Google Cloud", "Railway", "Gradle"] },
];

// Skills listed on my CV that don't appear in a portfolio project's tech stack.
const CV_SKILLS = ["PyTorch", "Git", "Azure", "PostgreSQL", "Prisma"];

function groupTechStack(techs: string[]) {
  const remaining = new Map(techs.map((tech) => [tech.toLowerCase(), tech]));

  const groups = TECH_GROUPS.map(({ label, items }) => ({
    label,
    items: items.flatMap((item) => {
      const tech = remaining.get(item.toLowerCase());
      if (!tech) return [];
      remaining.delete(item.toLowerCase());
      return [tech];
    }),
  }));

  groups.push({ label: "Other", items: [...remaining.values()] });
  return groups.filter((group) => group.items.length > 0);
}

export function TechStackSection() {
  const container = useRef<HTMLElement>(null);

  // Extract all unique tech stack items across all projects
  const techGroups = groupTechStack(
    Array.from(new Set([...projects.flatMap((project) => project.techStack), ...CV_SKILLS]))
  );

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".tech-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".tech-group-title",
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", stagger: 0.08 },
      "-=0.3"
    )
    .fromTo(".tech-icon",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.03 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="tech-stack"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 flex flex-col gap-8 scroll-mt-6"
    >
      <div className="tech-title flex flex-col items-center text-center gap-6">
        <SectionHeader title="Tools of" italic="the trade." singleLine />
        <p className="text-sm leading-relaxed text-text-secondary">
          Languages, frameworks and platforms I've used across my projects and work.
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full">
        {techGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-6 w-full">
            <div className="tech-group-title eyebrow text-text-secondary">
              <span className="text-heading">{group.label}</span>
              <span className="eyebrow-line flex-1 !w-auto" />
              <span className="tabular-nums">{String(group.items.length).padStart(2, "0")}</span>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {group.items.map((tech) => (
                <div
                  key={tech}
                  className="tech-icon glass-card rounded-2xl w-[5.5rem] aspect-square flex flex-col items-center justify-center gap-2.5 p-2 text-text-secondary hover:text-heading hover:-translate-y-1 group"
                  title={tech}
                >
                  {getTechIcon(tech)}
                  <span className="text-[9px] font-semibold tracking-[0.12em] uppercase text-center leading-tight line-clamp-2">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
