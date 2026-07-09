import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { experiences } from "../data/content";

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion() || window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${experiences.length * 100}%`,
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const idx = Math.min(
            experiences.length - 1,
            Math.floor(self.progress * experiences.length)
          );
          setActive(idx);
        },
      });
      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    imgRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        opacity: i === active ? 1 : 0,
        duration: 0.6,
        ease: "power2.out",
      });
    });
  }, [active]);

  const current = experiences[active];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center bg-bg-alt py-20 md:py-0"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
        <div className="relative h-[320px] overflow-hidden rounded-[20px] md:h-[480px]">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="h-full w-full object-cover sepia-[.15] saturate-[1.1]"
              />
            </div>
          ))}
        </div>

        <div>
          <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
            التجربة والخدمات
          </span>
          <h2 className="font-display mb-6 text-3xl text-text md:text-4xl">
            تجربة تتجاوز الإقامة
          </h2>
          <div className="min-h-[110px]">
            <h3 className="font-display text-2xl text-accent">
              {current.title}
            </h3>
            <p className="mt-3 max-w-sm text-base leading-7 text-muted">
              {current.description}
            </p>
          </div>
          <div className="mt-8 flex gap-2">
            {experiences.map((_, i) => (
              <span
                key={i}
                className={`h-1 w-8 rounded-full transition-colors ${
                  i === active ? "bg-accent" : "bg-accent-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
