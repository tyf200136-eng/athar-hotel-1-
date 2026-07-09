import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const buildingRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        nameRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        buildingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.6, ease: "power3.out", delay: 0.6 }
      );
      gsap.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out", delay: 1.3 }
      );

      if (!prefersReducedMotion()) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(nameRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(buildingRef.current, {
          yPercent: -32,
          rotateX: 4,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={bgRef}
        className="absolute inset-[-10%] -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, #FBF6EA 0%, #F7F1E6 45%, #EFE2C9 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-40 mix-blend-multiply"
          style={{
            backgroundImage:
              "radial-gradient(rgba(140,127,104,0.12) 1px, transparent 1px)",
            backgroundSize: "3px 3px",
          }}
        />
      </div>

      <h1
        ref={nameRef}
        className="font-display select-none text-[26vw] leading-none text-accent/15 md:text-[20vw]"
        aria-hidden="true"
      >
        أثر
      </h1>

      <div
        ref={buildingRef}
        className="pointer-events-none absolute bottom-0 flex w-full justify-center"
      >
        <svg
          viewBox="0 0 900 420"
          className="h-[46vh] w-auto md:h-[52vh]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="mud-center" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D9B98A" />
              <stop offset="55%" stopColor="#C08B4E" />
              <stop offset="100%" stopColor="#9C6B38" />
            </linearGradient>
            <linearGradient id="mud-wing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4D2AC" />
              <stop offset="100%" stopColor="#C7AD82" />
            </linearGradient>
          </defs>

          <ellipse cx="450" cy="336" rx="410" ry="14" fill="#3A3226" opacity="0.08" />

          <rect x="40" y="222" width="150" height="112" rx="4" fill="url(#mud-wing)" />
          <rect x="580" y="196" width="200" height="138" rx="4" fill="url(#mud-wing)" />
          <rect x="210" y="130" width="350" height="204" rx="4" fill="url(#mud-center)" />

          <path
            d="M210 130 L224 108 L238 130 L252 108 L266 130 L280 108 L294 130 L308 108 L322 130 L336 108 L350 130 L364 108 L378 130 L392 108 L406 130 L420 108 L434 130 L448 108 L462 130 L476 108 L490 130 L504 108 L518 130 L532 108 L546 130 L560 130"
            fill="none"
            stroke="#C9A876"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          <g stroke="#B5652C" strokeWidth="2" opacity="0.55">
            {Array.from({ length: 3 }).map((_, row) =>
              Array.from({ length: 3 }).map((_, col) => (
                <polygon
                  key={`${row}-${col}`}
                  points={`${250 + col * 32},${218 + row * 32} ${
                    266 + col * 32
                  },${234 + row * 32} ${250 + col * 32},${250 + row * 32} ${
                    234 + col * 32
                  },${234 + row * 32}`}
                  fill="none"
                />
              ))
            )}
          </g>

          <path
            d="M410 334 L410 268 Q410 240 438 240 Q466 240 466 268 L466 334 Z"
            fill="#3A3226"
          />
          <path
            d="M410 334 L410 268 Q410 240 438 240 Q466 240 466 268 L466 334"
            fill="none"
            stroke="#C9A876"
            strokeWidth="2"
          />

          <rect x="90" y="250" width="18" height="24" fill="#3A3226" opacity="0.5" rx="2" />
          <rect x="640" y="230" width="18" height="24" fill="#3A3226" opacity="0.5" rx="2" />
          <rect x="690" y="230" width="18" height="24" fill="#3A3226" opacity="0.5" rx="2" />

          {[
            { x: 20, h: 1 },
            { x: 205, h: 0.75 },
            { x: 575, h: 0.8 },
            { x: 875, h: 1.05 },
          ].map((p, i) => (
            <g
              key={i}
              transform={`translate(${p.x}, ${334 - 70 * p.h}) scale(${p.h})`}
            >
              <line x1="0" y1="0" x2="0" y2="70" stroke="#3A3226" strokeWidth="4" />
              <path
                d="M0 0 Q-32 -14 -50 -4 M0 0 Q32 -14 50 -4 M0 0 Q-22 -32 -36 -46 M0 0 Q22 -32 36 -46 M0 0 Q0 -36 0 -50"
                stroke="#3A3226"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>
      </div>

      <p
        ref={taglineRef}
        className="absolute bottom-24 max-w-md px-6 text-center font-body text-base text-muted md:bottom-28 md:text-lg"
      >
        الصحراء تمحو كل شيء، إلا الأثر الذي يستحق أن يبقى.
      </p>

      <div className="absolute bottom-8 flex flex-col items-center gap-2 text-muted">
        <span className="text-xs tracking-[0.3em]">مرر للأسفل</span>
        <span className="h-8 w-px animate-pulse bg-muted/60" />
      </div>
    </section>
  );
}