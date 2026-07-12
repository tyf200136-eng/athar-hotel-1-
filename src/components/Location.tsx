import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

const locationVideoSrc = "/location.mp4";
const MAPS_URL = "https://www.google.com/maps?q=24.7386,46.5761";

export default function Location() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const isSmall = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      if (reduced || isSmall) {
        gsap.set([line1Ref.current, line2Ref.current], {
          yPercent: 0,
          opacity: 1,
        });
        gsap.set(videoWrapRef.current, { scale: 1, opacity: 1 });
        gsap.set(ctaRef.current, { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      tl.to(
        line1Ref.current,
        { yPercent: -140, ease: "none", duration: 0.35 },
        0
      )
        .to(
          line2Ref.current,
          { yPercent: 140, ease: "none", duration: 0.35 },
          0
        )
        .to(
          [line1Ref.current, line2Ref.current],
          { opacity: 0, ease: "none", duration: 0.35 },
          0
        );

      tl.fromTo(
        videoWrapRef.current,
        { opacity: 0, scale: 0, borderRadius: "50%" },
        { opacity: 1, scale: 1, borderRadius: "0px", ease: "none", duration: 0.55 },
        0.35
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, ease: "none", duration: 0.1 },
        0.9
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative w-full md:h-[160vh]"
    >
      <div className="relative flex min-h-[100svh] w-full flex-col items-center justify-center gap-6 overflow-hidden bg-bg px-6 py-24 text-center md:sticky md:top-0 md:h-screen md:py-0">
        <div
          ref={videoWrapRef}
          className="relative z-0 order-2 aspect-video w-full max-w-xl overflow-hidden md:absolute md:inset-0 md:order-none md:aspect-auto md:max-w-none"
          style={{ transformOrigin: "50% 50%" }}
        >
          <video
            src={locationVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>

        <p
          ref={line1Ref}
          className="font-display relative z-10 order-1 text-2xl leading-relaxed text-text md:text-4xl"
        >
          أثر يقع داخل حي تاريخي في الدرعية، على أطراف وادي حنيفة،
        </p>

        <p
          ref={line2Ref}
          className="font-display relative z-10 order-3 text-2xl leading-relaxed text-text md:text-4xl"
        >
          حيث الطين والنخيل يرويان القصة قبل أي كلمة.
        </p>

        
          <a
          ref={ctaRef}
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 order-4 mt-4 inline-flex items-center gap-2 rounded-full border border-accent-gold/50 bg-white/30 px-5 py-2.5 text-xs tracking-[0.15em] text-accent backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent-gold hover:shadow-md md:absolute md:bottom-16 md:mt-0 md:opacity-0"
        >
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 18s6-5.686 6-10a6 6 0 10-12 0c0 4.314 6 10 6 10z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          عرض الموقع على خرائط جوجل — 24.7386° N&nbsp;&nbsp;46.5761° E
        </a>
      </div>
    </section>
  );
}

