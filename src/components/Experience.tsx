import { useEffect, useRef, useState } from "react";
import { experiences } from "../data/content";

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const targets = imageRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = targets.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-bg-alt py-40 md:py-40"
    >
      <div className="mx-auto max-w-6xl px-6 md:grid md:grid-cols-[220px_1fr_300px] md:gap-12">
        <div className="mb-10 md:sticky md:top-28 md:mb-0 md:h-fit md:self-start">
          <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
            التجربة والخدمات
          </span>
          <h2 className="font-display mb-8 text-2xl text-text md:text-3xl">
            تجربة تتجاوز الإقامة
          </h2>
          <ul className="space-y-4">
            {experiences.map((exp, i) => (
              <li
                key={exp.id}
                className={`text-sm transition-colors duration-500 md:text-base ${
                  active === i
                    ? "font-bold text-accent"
                    : "text-muted"
                }`}
              >
                {exp.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-10 md:gap-24 md:py-32">
          {experiences.map((exp) => (
            <div key={exp.id} className="md:hidden">
              <h3 className="font-display mb-2 text-xl text-accent">
                {exp.title}
              </h3>
              <p className="mb-4 text-sm leading-7 text-muted">
                {exp.description}
              </p>
            </div>
          ))}
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
              className="relative mx-auto h-[46vh] w-full max-w-xl overflow-hidden rounded-[24px] border border-accent-gold/30 shadow-[0_12px_40px_rgba(58,50,38,0.12)] transition-opacity duration-700 md:h-[58vh] md:max-w-2xl"
              style={{ opacity: active === i ? 1 : 0.35 }}
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="h-full w-full object-cover sepia-[.35] saturate-[.85] contrast-[.95] brightness-[1.03]"
              />
              {/* طبقة تدرّج دافئ تُوحّد لون أي صورة (حتى لو كانت باردة الألوان)
                  مع هوية الموقع الرملية/الطينية */}
              <div
                className="pointer-events-none absolute inset-0 mix-blend-multiply"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(201,168,118,0.35), rgba(181,101,44,0.16) 55%, rgba(58,50,38,0.12))",
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 hidden md:mt-0 md:block md:h-fit md:self-start md:sticky md:top-28">
          <div className="relative min-h-[160px]">
            {experiences.map((exp, i) => (
              <p
                key={exp.id}
                className={`absolute inset-x-0 top-0 max-w-xs text-base leading-7 text-muted transition-opacity duration-500 ${
                  active === i ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {exp.description}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}