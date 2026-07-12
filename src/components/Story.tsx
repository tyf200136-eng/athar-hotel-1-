import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { storyBeats } from "../data/content";

export default function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pathsRef = useRef<(SVGPathElement | null)[]>([]);
  const captionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const isSmall = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const paths = pathsRef.current.filter(Boolean) as SVGPathElement[];

      if (reduced || isSmall) {
        // graceful degrade: normal scroll-reveal, no pin
        paths.forEach((p) => {
          p.style.strokeDasharray = "0";
        });
        captionsRef.current.forEach((cap) => {
          if (!cap) return;
          gsap.fromTo(
            cap,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: { trigger: cap, start: "top 80%" },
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

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=220%",
        pin: pinRef.current,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          // distribute the line-drawing across the whole scroll
          paths.forEach((path, i) => {
            const segStart = i / paths.length;
            const segEnd = (i + 1) / paths.length;
            const local = gsap.utils.clamp(
              0,
              1,
              (progress - segStart) / (segEnd - segStart)
            );
            gsap.set(path, {
              strokeDashoffset: lengths[i] * (1 - local),
            });
          });

          // captions: clean crossfade, one fully visible at a time —
          // no lingering partial opacity, so text never overlaps unreadably
          const n = storyBeats.length;
          const segWidth = 1 / n;
          captionsRef.current.forEach((cap, i) => {
            if (!cap) return;
            const segStart = i * segWidth;
            const segEnd = segStart + segWidth;
            const fadeInEnd = segStart + segWidth * 0.25;
            const fadeOutStart = segEnd - segWidth * 0.25;
            const isLast = i === n - 1;

            let opacity = 0;
            if (progress < segStart) {
              opacity = 0;
            } else if (progress < fadeInEnd) {
              opacity = (progress - segStart) / (fadeInEnd - segStart);
            } else if (progress < fadeOutStart) {
              opacity = 1;
            } else if (progress < segEnd) {
              opacity = isLast
                ? 1
                : 1 - (progress - fadeOutStart) / (segEnd - fadeOutStart);
            } else {
              opacity = isLast ? 1 : 0;
            }

            gsap.set(cap, { opacity, y: (1 - opacity) * 12 });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-bg-alt"
    >
      <div
        ref={pinRef}
        className="flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6 py-24 md:px-12 md:py-0"
      >
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:gap-16">
          {/* captions */}
          <div className="relative flex w-full flex-col gap-6 md:w-2/5">
            <span className="mb-2 block text-xs tracking-[0.3em] text-muted">
              قصتنا
            </span>
            <div className="relative min-h-[220px] md:min-h-[180px]">
              {storyBeats.map((beat, i) => (
                <div
                  key={beat.id}
                  ref={(el) => {
                    captionsRef.current[i] = el;
                  }}
                  className="opacity-0 md:absolute md:inset-x-0 md:top-0"
                >
                  <h3 className="font-display text-2xl text-text md:text-3xl">
                    {beat.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-muted md:text-base">
                    {beat.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* self-drawing sketch — a multi-tower Najdi skyline, à la At-Turaif */}
          <div className="w-full md:w-3/5">
            <svg
              viewBox="0 0 600 400"
              className="h-auto w-full"
              fill="none"
              stroke="var(--color-accent-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* ground line */}
              <path
                ref={(el) => {
                  pathsRef.current[0] = el;
                }}
                d="M20 360 L580 360"
                stroke="var(--color-text)"
                strokeOpacity="0.3"
              />

              {/* left wing wall */}
              <path
                ref={(el) => {
                  pathsRef.current[1] = el;
                }}
                d="M40 360 L40 220 L120 220 L120 360"
              />

              {/* tower 1 — tall tapered Najdi tower with crenellation */}
              <path
                ref={(el) => {
                  pathsRef.current[2] = el;
                }}
                d="M120 360 L130 140 L180 140 L190 360"
              />
              <path
                ref={(el) => {
                  pathsRef.current[3] = el;
                }}
                d="M130 140 L135 128 L142 140 L148 128 L155 140 L160 128 L167 140 L172 128 L180 140"
              />

              {/* connecting wall with niches */}
              <path
                ref={(el) => {
                  pathsRef.current[4] = el;
                }}
                d="M190 360 L190 250 L300 250 L300 360"
              />
              <path
                ref={(el) => {
                  pathsRef.current[5] = el;
                }}
                d="M210 270 L220 260 L230 270 Z M240 270 L250 260 L260 270 Z M270 270 L280 260 L290 270 Z"
                stroke="var(--color-text)"
                strokeOpacity="0.4"
              />

              {/* central tower — the grand one, with arched window */}
              <path
                ref={(el) => {
                  pathsRef.current[6] = el;
                }}
                d="M300 360 L310 100 L370 100 L380 360"
              />
              <path
                ref={(el) => {
                  pathsRef.current[7] = el;
                }}
                d="M310 100 L318 84 L328 100 L338 84 L348 100 L358 84 L366 100 L374 84 L380 100"
              />
              <path
                ref={(el) => {
                  pathsRef.current[8] = el;
                }}
                d="M330 160 Q340 145 350 160 L350 200 L330 200 Z"
                stroke="var(--color-text)"
                strokeOpacity="0.5"
              />

              {/* right wall with niches */}
              <path
                ref={(el) => {
                  pathsRef.current[9] = el;
                }}
                d="M380 360 L380 230 L480 230 L480 360"
              />
              <path
                ref={(el) => {
                  pathsRef.current[10] = el;
                }}
                d="M400 250 L410 240 L420 250 Z M430 250 L440 240 L450 250 Z M460 250 L470 240 L480 250 Z"
                stroke="var(--color-text)"
                strokeOpacity="0.4"
              />

              {/* far right small tower */}
              <path
                ref={(el) => {
                  pathsRef.current[11] = el;
                }}
                d="M480 360 L488 180 L528 180 L536 360"
              />
              <path
                ref={(el) => {
                  pathsRef.current[12] = el;
                }}
                d="M488 180 L494 168 L500 180 L506 168 L512 180 L518 168 L524 180 L528 180"
              />

              {/* distant palm trees */}
              <path
                ref={(el) => {
                  pathsRef.current[13] = el;
                }}
                d="M60 360 Q58 320 62 290 Q66 270 64 250 M64 250 Q50 245 48 235 M64 250 Q78 245 80 235 M64 250 Q56 240 54 228 M64 250 Q72 240 74 228"
                stroke="var(--color-text)"
                strokeOpacity="0.3"
              />
              <path
                ref={(el) => {
                  pathsRef.current[14] = el;
                }}
                d="M555 360 Q553 330 557 310 Q560 295 558 280 M558 280 Q548 276 546 268 M558 280 Q568 276 570 268 M558 280 Q552 272 550 262 M558 280 Q564 272 566 262"
                stroke="var(--color-text)"
                strokeOpacity="0.3"
              />

              {/* horizon hills */}
              <path
                ref={(el) => {
                  pathsRef.current[15] = el;
                }}
                d="M0 360 Q100 340 200 352 Q300 345 400 355 Q500 342 600 350"
                stroke="var(--color-text)"
                strokeOpacity="0.15"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}