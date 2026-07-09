import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { galleryImages } from "../data/content";

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;

    const distance = track.scrollWidth / 2;

    tweenRef.current = gsap.to(track, {
      x: `-=${distance}`,
      duration: 40,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % distance}px`,
      },
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const pause = () => tweenRef.current?.pause();
  const resume = () => tweenRef.current?.play();

  const doubled = [...galleryImages, ...galleryImages];

  return (
    <section id="gallery" className="w-full overflow-hidden py-24 md:py-32">
      <div className="mx-auto mb-10 max-w-6xl px-6">
        <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
          معرض عام
        </span>
        <h2 className="font-display text-3xl text-text md:text-4xl">
          لمحات من أثر
        </h2>
      </div>

      <div
        className="flex w-max gap-6 px-6"
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
      >
        {doubled.map((img, i) => (
          <figure
            key={`${img.id}-${i}`}
            className="metallic-card w-[280px] shrink-0 md:w-[360px]"
          >
            <img
              src={img.src}
              alt={img.caption}
              className="h-[340px] w-full object-cover sepia-[.15] saturate-[1.1] md:h-[420px]"
              loading="lazy"
              draggable={false}
            />
            <figcaption className="relative px-5 py-4 text-sm text-muted">
              {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
