import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { education } from "../../data/education";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".edu-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".edu-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="education"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[2fr_0.8fr] gap-10 lg:gap-14 scroll-mt-6"
    >
      {/* Mirrored version of the experience layout: title on the right, timeline on the left */}
      <div className="edu-title flex flex-col gap-6 self-start lg:order-2 lg:items-end lg:text-right">
        <SectionHeader title="Where I" italic="studied." />
        <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
          Informatics Engineering at Bandung Institute of Technology.
        </p>
      </div>

      <div className="relative lg:order-1">
        {/* Timeline rail */}
        <div className="hidden md:block absolute right-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-rose-deep/40 via-rose-deep/15 to-transparent" />

        <div className="flex flex-col gap-5">
          {education.map((edu) => (
            <div key={edu.id} className="edu-card relative md:pr-12">
              {/* Timeline dot */}
              <span className="hidden md:block absolute right-0 top-8 w-[15px] h-[15px] rounded-full bg-bg-main border border-rose shadow-[0_0_0_4px_rgba(244,183,203,0.12)]" />

              <div className="glass-card rounded-3xl p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-6">
                  <h3 className="font-serif text-2xl leading-snug text-heading">{edu.degree}</h3>
                  <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-rose-deep whitespace-nowrap">
                    {edu.period}
                  </p>
                </div>

                <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                  <span className="font-serif italic text-base text-heading/80">{edu.school}</span>
                  {edu.note && (
                    <span className="text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-rose-deep/25 text-text-secondary">
                      {edu.note}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
