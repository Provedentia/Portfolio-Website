import { ArrowUpRight } from "lucide-react";
import { links } from "@/data/content";
import { Reveal } from "./motion";

const Footer = () => (
  <footer id="contact" className="mt-32 scroll-mt-16 border-t border-border">
    <div className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <p className="eyebrow mb-6">Get in touch</p>
      </Reveal>
      <Reveal delay={80}>
        <a
          href={`mailto:${links.email}`}
          className="group inline-flex flex-wrap items-baseline gap-x-4 font-serif text-[clamp(2rem,6vw,4.75rem)] leading-[1.05] tracking-tight"
        >
          <span className="link-draw">Say hello</span>
          <ArrowUpRight
            className="h-[0.6em] w-[0.6em] self-center text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
            strokeWidth={1.25}
          />
        </a>
      </Reveal>
      <Reveal delay={160}>
        <p className="mt-4 max-w-md text-muted-foreground">
          I'm looking for Summer 2027 internships in machine learning and systems. Email is the best way to reach me.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        {[
          { label: "Email", href: `mailto:${links.email}`, text: links.email },
          { label: "Phone", href: `tel:${links.phone}`, text: links.phoneDisplay },
          { label: "GitHub", href: links.github, text: "Provedentia" },
          { label: "LinkedIn", href: links.linkedin, text: "suhaibaden" },
        ].map((l) => (
          <div key={l.label} className="min-w-0">
            <p className="eyebrow mb-1.5">{l.label}</p>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="link-draw"
            >
              {l.text}
            </a>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-col justify-between gap-2 border-t border-border pt-6 sm:flex-row">
        <p className="eyebrow">© {new Date().getFullYear()} Suhaib Aden</p>
        <p className="eyebrow">Evanston, Illinois</p>
      </div>
    </div>
  </footer>
);

export default Footer;
