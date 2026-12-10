import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { publications, MY_NAME } from "../../data/publications";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function PublicationsSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".publications-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".publication-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="publications"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 flex flex-col gap-10 scroll-mt-6"
    >
      <div className="publications-title flex flex-col items-center text-center gap-6">
        <SectionHeader title="Published" italic="research." singleLine />
        <p className="text-sm leading-relaxed text-text-secondary">
          Peer-reviewed papers from my research in AI and natural language processing.
        </p>
      </div>

      <div className="flex flex-col gap-5 w-full max-w-4xl mx-auto">
        {publications.map((pub) => (
          <article key={pub.id} className="publication-card glass-card rounded-3xl p-6 md:p-10 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-burgundy text-[#FCE6EE]">
                {pub.publisher}
              </span>
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-rose-deep">
                {pub.venueShort} · {pub.location}
              </span>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl leading-snug text-heading">{pub.title}</h3>

            <div className="flex flex-col gap-1.5">
              <p className="text-sm text-text-secondary">
                {pub.authors.map((author, idx) => (
                  <Fragment key={author}>
                    {idx > 0 && ", "}
                    {author === MY_NAME ? (
                      <span className="font-semibold text-heading">{author}</span>
                    ) : (
                      author
                    )}
                  </Fragment>
                ))}
              </p>
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-xs text-text-secondary hover:text-heading transition-colors break-all"
              >
                DOI: {pub.doi}
              </a>
            </div>

            <div className="pt-2">
              <a href={pub.url} target="_blank" rel="noopener noreferrer" className="btn-pill">
                Read on IEEE Xplore
                <span className="btn-circle"><ArrowUpRight size={16} /></span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
