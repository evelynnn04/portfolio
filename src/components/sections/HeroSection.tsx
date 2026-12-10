import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(".hero-image-container",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
    )
    .fromTo(".hero-text",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12 },
      "-=1.1"
    );
  }, { scope: container });

  return (
    <section
      ref={container}
      className="panel-pink w-full min-h-[640px] md:min-h-[680px] flex flex-col md:flex-row"
    >
      {/* Large glow behind the portrait */}
      <div className="absolute left-[-5%] top-[10%] w-[60%] h-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),transparent)] pointer-events-none" />

      {/* Text column */}
      <div className="relative z-10 flex flex-col justify-center gap-8 p-8 md:p-14 md:w-[55%] md:ml-auto">
        <h1 className="hero-text display-title text-6xl md:text-8xl text-heading">
          Hello,
          <br />
          <em>this is Eve.</em>
        </h1>

        <p className="hero-text max-w-md text-sm md:text-base leading-relaxed text-heading/75">
          Fast-track Master's student in Informatics Engineering at Bandung Institute of Technology with a strong interest in artificial intelligence and data-driven technologies, complemented by hands-on experience in full-stack web development.
        </p>

        <div className="hero-text flex flex-wrap items-center gap-6 md:gap-8">
          <a href="#projects" className="btn-pill">
            View Projects
            <span className="btn-circle">
              <ArrowRight size={16} />
            </span>
          </a>
          <a href="#experience" className="btn-ghost">
            My Experience
          </a>
        </div>
      </div>

      {/* Portrait */}
      <div className="hero-image-container relative md:absolute md:left-0 md:bottom-0 md:w-[48%] h-[420px] md:h-full flex items-end justify-center md:justify-start md:pl-6">
        <img
          src="/photo/photo-1.png"
          alt="Eve"
          className="relative z-0 h-full max-h-[640px] w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)]"
        />
      </div>
    </section>
  );
}
