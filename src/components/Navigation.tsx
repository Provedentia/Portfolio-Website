import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { links } from "@/data/content";

const items = [
  { hash: "experience", label: "Experience" },
  { hash: "projects", label: "Projects" },
  { hash: "about", label: "About" },
  { hash: "contact", label: "Contact" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current: string | null = null;
      for (const { hash } of items) {
        const el = document.getElementById(hash);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = hash;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const go = (hash: string) => (e: React.MouseEvent) => {
    setOpen(false);
    const el = document.getElementById(hash);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${hash}`);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`font-serif text-2xl leading-none tracking-tight transition-opacity duration-500 ${
            scrolled || open ? "opacity-100" : "opacity-0"
          }`}
        >
          Suhaib Aden
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {items.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              onClick={go(item.hash)}
              aria-current={active === item.hash ? "page" : undefined}
              className={`link-draw text-sm transition-colors ${
                active === item.hash ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-foreground/80 px-4 py-1.5 text-sm transition-colors duration-300 hover:bg-foreground hover:text-background"
          >
            Résumé
          </a>
        </div>

        <button
          className="md:hidden eyebrow text-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 pb-6">
          {items.map((item) => (
            <a key={item.hash} href={`/#${item.hash}`} onClick={go(item.hash)} className="py-2 font-serif text-3xl">
              {item.label}
            </a>
          ))}
          <a href={links.resume} target="_blank" rel="noopener noreferrer" className="py-2 font-serif text-3xl text-primary">
            Résumé
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
