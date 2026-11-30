import { CSSProperties, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Plus } from "lucide-react";
import { experiences, links, projects, skills } from "@/data/content";
import { Reveal } from "@/components/motion";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const SectionHeading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <Reveal className="mb-10 flex items-baseline gap-4 border-b border-foreground pb-4">
    <span className="font-mono text-xs text-primary">{eyebrow}</span>
    <h2 className="font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
  </Reveal>
);

const ExperienceRow = ({ exp, defaultOpen }: { exp: (typeof experiences)[number]; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group grid w-full grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-6 text-left md:grid-cols-12 md:items-baseline"
      >
        <span className="order-2 col-span-2 font-mono text-xs text-muted-foreground md:order-none md:col-span-2">
          {exp.start} – {exp.end}
        </span>
        <span className="md:col-span-4">
          <span className="block font-serif text-2xl leading-tight tracking-tight transition-colors group-hover:text-primary md:text-[1.75rem]">
            {exp.company}
          </span>
          <span className="block text-sm text-foreground/75">
            {exp.role}
            {exp.team && ` · ${exp.team}`}
          </span>
        </span>
        <span className="order-3 col-span-2 text-sm leading-relaxed text-muted-foreground md:order-none md:col-span-5">
          {exp.summary}
        </span>
        <span className="row-start-1 col-start-2 self-start md:row-auto md:col-start-auto md:col-span-1 md:justify-self-end">
          <Plus
            size={18}
            strokeWidth={1.5}
            className={`mt-1.5 text-muted-foreground transition-transform duration-300 group-hover:text-primary ${open ? "rotate-45" : ""}`}
          />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-8 md:grid md:grid-cols-12 md:gap-x-6">
            <div className="md:col-span-10 md:col-start-3">
              <ul className="space-y-2">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-foreground/80">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {[exp.location, ...exp.tags].filter(Boolean).join("  /  ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const { hash } = useLocation();
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
  }, [hash]);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-20 md:grid-cols-12 md:pt-36 md:pb-28">
        <div className="md:col-span-7">
          <p className="fade-in mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground" style={delay(0)}>
            <span className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Looking for Summer 2027 internships
          </p>

          <h1 className="fade-in font-serif text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.02em]" style={delay(80)}>
            Suhaib Aden
          </h1>

          <p className="fade-in mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 md:text-xl" style={delay(180)}>
            Computer science and math at Northwestern, class of 2028. Previously a software engineering intern on{" "}
            <span className="text-foreground">Amazon Alexa</span>. I work on machine learning and systems.
          </p>

          <div className="fade-in mt-9 flex flex-wrap items-center gap-3" style={delay(280)}>
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-colors duration-300 hover:bg-primary"
            >
              <Download size={15} />
              Résumé
            </a>
            {[
              { href: `mailto:${links.email}`, label: "Email", Icon: Mail },
              { href: links.github, label: "GitHub", Icon: Github },
              { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2.5 text-sm transition-colors duration-300 hover:border-foreground"
              >
                <Icon size={15} strokeWidth={1.75} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <figure className="fade-in max-w-sm md:col-span-5 md:max-w-none" style={delay(150)}>
          <div className="overflow-hidden rounded-md bg-muted">
            <img
              src="/me.jpg"
              alt="Suhaib Aden"
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            At the Temple of Debod on a trip to Madrid.
          </figcaption>
        </figure>
      </section>

      {/* Logos-as-type strip */}
      <section className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-4 border-y border-border py-6 md:flex-row md:items-center md:gap-10">
          <span className="eyebrow shrink-0">Experience at</span>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-serif text-2xl text-foreground/80">
            {["Amazon", "Jane Street AMP", "MAGICS Lab", "R&D Venture Studio", "Wise Home Healthcare"].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
        <SectionHeading eyebrow="01" title="Experience" />
        <Reveal className="mb-6 grid gap-2 rounded-md bg-accent/70 px-6 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
          <span className="eyebrow md:col-span-2">Education</span>
          <span className="md:col-span-7">
            <span className="font-serif text-2xl">Northwestern University</span>
            <span className="text-foreground/75"> · B.S. Computer Science and Mathematics</span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Deep Learning (Grad), Machine Learning, Operating Systems, Data Structures &amp; Algorithms
            </span>
          </span>
          <span className="font-mono text-xs text-accent-foreground md:col-span-3 md:text-right">Expected Jun 2028</span>
        </Reveal>
        <Reveal>
          <div>
            {experiences.map((exp, i) => (
              <ExperienceRow key={exp.company + exp.role} exp={exp} defaultOpen={i === 0} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
        <SectionHeading eyebrow="02" title="Projects" />
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 90}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-md border border-border bg-card p-7 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="eyebrow">{p.kicker}</span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </div>
                <h3 className="mt-5 font-serif text-3xl tracking-tight">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.short}</p>
                {p.stat && (
                  <p className="mt-5 text-sm">
                    <span className="font-serif text-2xl text-primary">{p.stat.value}</span>{" "}
                    <span className="text-muted-foreground">{p.stat.label}</span>
                  </p>
                )}
                <p className="mt-5 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {p.stack.join("  /  ")}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="eyebrow mb-3">Also</p>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {more.map((p) => (
              <li key={p.title}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group text-sm">
                  <span className="link-draw text-foreground">{p.title}</span>
                  <span className="text-muted-foreground"> · {p.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
        <SectionHeading eyebrow="03" title="About" />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/80 md:col-span-7">
            <Reveal>
              <p>
                My family came to the U.S. as Somali refugees and ran a grocery store in Minneapolis. Growing up,
                I spent a lot of time there, and I started building PCs and helping with tech for the people who
                came through the store.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <p>
                Seeing how much a working computer could change things for someone is what made me fall in love
                with technology. Now I get to work on the software side of that, and the goal is still the same:
                build things that actually help people.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-foreground">
                Outside of class I'm usually running, playing basketball, reading, or speedcubing. Ask me about my
                latest run, my best solve time, or whatever book I'm in the middle of!
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} className="space-y-5 md:col-span-4 md:col-start-9">
            {skills.map((g) => (
              <div key={g.label}>
                <p className="eyebrow mb-1.5">{g.label}</p>
                <p className="text-sm leading-relaxed text-foreground/80">{g.items.join(", ")}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Home;
