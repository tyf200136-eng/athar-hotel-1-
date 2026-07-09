import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { storyBeats } from "../data/content";

export default function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const isSmall = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];

      if (reduced || isSmall) {
        // graceful degrade: normal scroll-reveal, no pin
        paths.forEach((p) => {
          p.style.strokeDasharray = "0";
        });
        beatRefs.current.forEach((beat) => {
          if (!beat) return;
          gsap.fromTo(
            beat,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: { trigger: beat, start: "top 80%" },
            }
          );
        });
        return;
      }

      const lengths = paths.map((p) => p.getTotalLength());
      paths.forEach((p, i) => {
        gsap.set(p, {
          strokeDasharray: lengths[i],
          strokeDashoffset: lengths[i],
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      const stageCount = paths.length;
      paths.forEach((p, i) => {
        tl.to(
          p,
          { strokeDashoffset: 0, duration: 1, ease: "none" },
          i * (1 / stageCount)
        );
      });

      beatRefs.current.forEach((beat, i) => {
        if (!beat) return;
        const pos = i * (1 / storyBeats.length);
        tl.fromTo(
          beat,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power1.out" },
          pos + 0.05
        ).to(
          beat,
          { opacity: i === storyBeats.length - 1 ? 1 : 0.15, duration: 0.3 },
          pos + 0.32
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-bg-alt py-24 md:py-0"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col items-center gap-10 px-6 md:h-[100svh] md:flex-row md:justify-between">
        <div className="w-full max-w-md md:w-1/2">
          <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
            قصتنا
          </span>
          <div className="space-y-6">
            {storyBeats.map((beat, i) => (
              <div
                key={beat.id}
                ref={(el) => {
                  beatRefs.current[i] = el;
                }}
                className="opacity-0 md:absolute md:opacity-0 md:w-full md:max-w-md"
              >
                <h3 className="font-display text-2xl text-text md:text-3xl">
                  {beat.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted md:text-base">
                  {beat.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <svg
            viewBox="0 0 500 420"
            className="mx-auto h-auto w-full max-w-md"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
          >
            {/* estate base */}
            <path
              ref={(el) => {
                pathRefs.current[0] = el;
              }}
              d="M60 260 L60 380 L340 380 L340 260 Z"
              stroke="var(--color-text)"
              strokeWidth="2"
            />
            {/* tower */}
            <path
              ref={(el) => {
                pathRefs.current[1] = el;
              }}
              d="M110 160 L110 260 L190 260 L190 160 L150 110 Z"
              stroke="var(--color-text)"
              strokeWidth="2"
            />
            {/* door */}
            <path
              ref={(el) => {
                pathRefs.current[2] = el;
              }}
              d="M180 380 L180 320 Q180 300 200 300 Q220 300 220 320 L220 380"
              stroke="var(--color-accent)"
              strokeWidth="2"
            />
            {/* crenellations */}
            <path
              ref={(el) => {
                pathRefs.current[3] = el;
              }}
              d="M60 260 L75 235 L90 260 L105 235 L120 260 L135 235 L150 260 L165 235 L180 260 L195 235 L210 260 L225 235 L240 260 L255 235 L270 260 L285 235 L300 260 L315 235 L330 260 L340 260"
              stroke="var(--color-accent-gold)"
              strokeWidth="2"
            />
            {/* palm tree */}
            <path
              ref={(el) => {
                pathRefs.current[4] = el;
              }}
              d="M400 380 L400 280 M400 280 Q380 260 360 265 M400 280 Q420 260 440 265 M400 280 Q385 250 370 245 M400 280 Q415 250 430 245 M400 280 Q400 240 400 230"
              stroke="var(--color-text)"
              strokeWidth="2"
            />
            {/* wadi hanifa line */}
            <path
              ref={(el) => {
                pathRefs.current[5] = el;
              }}
              d="M20 400 Q160 385 250 400 T480 400"
              stroke="var(--color-muted)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
