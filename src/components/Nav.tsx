import { useEffect, useState } from "react";
import { navLinks } from "../data/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg/70 backdrop-blur-md shadow-[0_1px_0_rgba(201,168,118,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#top"
          className="font-display text-2xl tracking-widest text-text"
        >
          أثر
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-text/80 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            className="rounded-full border border-accent-gold/60 bg-white/30 px-5 py-2 text-sm font-bold text-accent backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent-gold hover:shadow-md"
          >
            احجز الآن
          </a>
        </nav>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="القائمة"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="block h-[1.5px] w-6 bg-text" />
          <span className="block h-[1.5px] w-6 bg-text" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 bg-bg/95 px-6 pb-6 backdrop-blur-md md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base text-text/85 border-b border-accent-gold/15"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full border border-accent-gold/60 bg-white/30 px-5 py-3 text-center text-sm font-bold text-accent"
          >
            احجز الآن
          </a>
        </nav>
      )}
    </header>
  );
}
