import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Mail } from "lucide-react";
import GithubOriginal from "devicons-react/icons/GithubOriginal";
import LinkedinPlain from "devicons-react/icons/LinkedinPlain";
import { asset } from "../../utils/asset";

const EMAIL = "yosianaevelyn5@gmail.com";

const contacts = [
  { label: "Email", title: EMAIL, href: `mailto:${EMAIL}`, icon: <Mail size={18} /> },
  {
    label: "LinkedIn",
    title: "in/evelynyosiana",
    href: "https://www.linkedin.com/in/evelynyosiana",
    icon: <LinkedinPlain size="18" color="currentColor" />,
  },
  {
    label: "GitHub",
    title: "evelynnn04",
    href: "https://github.com/evelynnn04",
    icon: <GithubOriginal size="18" color="currentColor" />,
  },
];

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
          <em className="shimmer-text">this is Eve.</em>
        </h1>

        <p className="hero-text max-w-md text-sm md:text-base leading-relaxed text-heading/75">
          Master's student in Informatics Engineering at Bandung Institute of Technology with a strong interest in artificial intelligence and data-driven technologies, complemented by hands-on experience in full-stack web development.
        </p>

        <div id="contact" className="hero-text flex flex-wrap items-center gap-4 md:gap-5 scroll-mt-24">
          <a href="#projects" className="btn-pill">
            View Projects
            <span className="btn-circle">
              <ArrowRight size={16} />
            </span>
          </a>

          <ul className="flex items-center gap-3" aria-label="Contact">
            {contacts.map((contact) => {
              const isExternal = contact.href.startsWith("http");
              return (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    data-tooltip={contact.title}
                    aria-label={contact.label}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="hero-contact [&_svg>g]:fill-current flex items-center justify-center w-12 h-12 rounded-full text-[var(--btn-circle-light)] bg-[linear-gradient(120deg,var(--btn-dark-1),var(--btn-dark-2))] shadow-[0_10px_24px_-12px_var(--color-burgundy)] hover:-translate-y-0.5 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
                  >
                    {contact.icon}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Portrait */}
      <div className="hero-image-container relative md:absolute md:left-0 md:bottom-0 md:w-[48%] h-[420px] md:h-full flex items-end justify-center md:justify-start md:pl-6">
        <img
          src={asset("/photo/photo-1.webp")}
          fetchPriority="high"
          decoding="async"
          alt="Evelyn Yosiana"
          className="relative z-0 h-full max-h-[640px] w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)]"
        />
      </div>
    </section>
  );
}
