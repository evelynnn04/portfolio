import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experiences } from "../../data/experiences";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "Sep 2024" -> sortable month number; "Present" sorts after every date. */
function monthValue(text: string) {
  const [month, year] = text.trim().toLowerCase().split(/\s+/);
  if (month === "present") return Infinity;
  return Number(year) * 12 + MONTHS.indexOf(month.slice(0, 3));
}

/** Newest end date first; roles ending at the same time: the later start first. */
const sortedExperiences = [...experiences].sort((a, b) => {
  const [aStart, aEnd = aStart] = a.period.split(" - ");
  const [bStart, bEnd = bStart] = b.period.split(" - ");
  return monthValue(bEnd) - monthValue(aEnd) || monthValue(bStart) - monthValue(aStart);
});
import { SectionHeader } from "../ui/SectionHeader";
import { CollapsibleCard } from "../ui/CollapsibleCard";

gsap.registerPlugin(ScrollTrigger);

export function ExperiencesSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".exp-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".exp-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="experience"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[0.8fr_2fr] gap-10 lg:gap-14 scroll-mt-6"
    >
      <div className="exp-title flex flex-col gap-6 self-start">
        <SectionHeader title="Where I've" italic="worked." />
      </div>

      <div className="relative">
        {/* Timeline rail */}
        <div className="hidden md:block absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-rose-deep/40 via-rose-deep/15 to-transparent" />

        <div className="flex flex-col gap-5">
          {sortedExperiences.map((exp) => (
            <div key={exp.id} className="exp-card relative md:pl-12">
              {/* Timeline dot */}
              <span className="hidden md:block absolute left-0 top-8 w-[15px] h-[15px] rounded-full bg-bg-main border border-rose shadow-[0_0_0_4px_rgba(244,183,203,0.12)]" />

              {/* All roles start collapsed. */}
              <CollapsibleCard
                header={
                  <>
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-6">
                      <h3 className="font-serif text-2xl leading-snug text-heading">{exp.role}</h3>
                      <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-rose-deep whitespace-nowrap">
                        {exp.period}
                      </p>
                    </div>

                    <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                      <span className="font-serif italic text-base text-heading/80">{exp.company}</span>
                      {exp.employmentType && (
                        <span className="text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-rose-deep/25 text-text-secondary">
                          {exp.employmentType}
                        </span>
                      )}
                    </p>
                  </>
                }
              >
                <ul className="space-y-2.5 text-text-secondary text-sm leading-relaxed">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-[8px] w-1.5 h-1.5 rounded-full bg-rose-deep/70 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CollapsibleCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
