import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { awards } from "../../data/awards";
import { SectionHeader } from "../ui/SectionHeader";
import { CollapsibleCard } from "../ui/CollapsibleCard";

gsap.registerPlugin(ScrollTrigger);

/** Awards as a timeline, laid out like the experience section. */
export function AwardsSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".awards-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".award-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="awards"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[0.8fr_2fr] gap-10 lg:gap-14 scroll-mt-6"
    >
      <div className="awards-title flex flex-col gap-6 self-start">
        <SectionHeader title="Awards &" italic="recognition." />
        <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
          Competitions where my teams and I were recognised.
        </p>
      </div>

      <div className="relative">
        {/* Timeline rail */}
        <div className="hidden md:block absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-rose-deep/40 via-rose-deep/15 to-transparent" />

        <div className="flex flex-col gap-5">
          {awards.map((award) => (
            <div key={award.id} className="award-card relative md:pl-12">
              {/* Timeline dot */}
              <span className="hidden md:block absolute left-0 top-8 w-[15px] h-[15px] rounded-full bg-bg-main border border-rose shadow-[0_0_0_4px_rgba(244,183,203,0.12)]" />

              {/* No body, so CollapsibleCard renders a plain card. */}
              <CollapsibleCard
                header={
                  <>
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-6">
                      <h3 className="font-serif text-2xl leading-snug text-heading">{award.event}</h3>
                      <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-rose-deep whitespace-nowrap">
                        {award.date}
                      </p>
                    </div>

                    <span className="mt-3 inline-block text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-rose-deep/25 text-text-secondary">
                      {award.result}
                    </span>
                  </>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
