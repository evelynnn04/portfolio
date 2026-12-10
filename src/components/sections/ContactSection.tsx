import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubOriginal, LinkedinPlain } from "devicons-react";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "yosianaevelyn5@gmail.com";

const contacts = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Mail size={20} />,
  },
  {
    label: "LinkedIn",
    value: "in/evelynyosiana",
    href: "https://www.linkedin.com/in/evelynyosiana",
    icon: <LinkedinPlain size="20" color="currentColor" />,
  },
  {
    label: "GitHub",
    value: "evelynnn04",
    href: "https://github.com/evelynnn04",
    icon: <GithubOriginal size="20" color="currentColor" />,
  },
];

export function ContactSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".contact-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(".contact-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
      "-=0.3"
    );
  }, { scope: container });

  return (
    <section
      id="contact"
      ref={container}
      className="panel-pink w-full p-8 md:p-14 flex flex-col items-center gap-8 scroll-mt-6"
    >
      <div className="contact-title flex flex-col items-center text-center gap-6">
        <SectionHeader title="Let's work" italic="together." singleLine />
        <p className="max-w-md text-sm leading-relaxed text-text-secondary">
          Have a project, a role or just a question? My inbox is always open.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-4 w-full max-w-5xl">
        {contacts.map((contact) => {
          const isExternal = contact.href.startsWith("http");

          return (
            <a
              key={contact.label}
              href={contact.href}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="contact-card group glass-card rounded-3xl p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--btn-circle-light)] shrink-0 text-burgundy">
                {contact.icon}
              </span>
              <span className="flex-1 min-w-0 flex flex-col gap-1">
                <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-rose-deep">
                  {contact.label}
                </span>
                <span className="text-sm text-heading truncate">{contact.value}</span>
              </span>
              <span className="btn-circle-outline shrink-0">
                <ArrowUpRight size={16} />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
