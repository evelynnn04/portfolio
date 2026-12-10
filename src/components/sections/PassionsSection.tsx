import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BrainCircuit, MessagesSquare, Layers } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const passions = [
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    points: ["Model training", "Evaluation", "MLOps"],
  },
  {
    title: "Natural Language Processing",
    icon: MessagesSquare,
    points: ["LLMs & RAG", "Text classification", "Information retrieval"],
  },
  {
    title: "Fullstack",
    icon: Layers,
    points: ["React & TypeScript", "REST APIs", "Databases"],
  },
];

export function PassionsSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".passions-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".passion-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="about"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr] gap-10 lg:gap-12 items-center scroll-mt-6"
    >
      <div className="passions-title flex flex-col gap-6">
        <SectionHeader
          title="What I'm"
          italic="passionate about."
        />
        <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
          From research-grade models to production-ready interfaces, these are the areas I enjoy building in the most.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {passions.map(({ title, icon: Icon, points }) => (
          <div
            key={title}
            className="passion-card glass-card-burgundy rounded-3xl p-6 flex flex-col gap-6 min-h-[240px] hover:-translate-y-1"
          >
            <div className="flex items-center">
              <span className="w-12 h-12 rounded-2xl bg-rose text-burgundy flex items-center justify-center">
                <Icon size={22} strokeWidth={1.5} />
              </span>
            </div>
            <div className="flex flex-col gap-3 mt-auto">
              <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-heading">{title}</h3>
              <ul className="text-xs leading-relaxed text-text-secondary space-y-0.5">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
