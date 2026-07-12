import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { galleryImages } from "../data/content";

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const first = itemsRef.current[0];
    const firstOfSecondSet = itemsRef.current[galleryImages.length];
    if (!track || !first || !firstOfSecondSet || prefersReducedMotion()) return;

    const distance = Math.abs(
      firstOfSecondSet.getBoundingClientRect().left -
        first.getBoundingClientRect().left
    );

    if (!distance || Number.isNaN(distance)) return;

    tweenRef.current = gsap.to(track, {
      x: `-=${distance}`,
      duration: 45,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => `${gsap.utils.wrap(-distance, 0, parseFloat(x))}px`,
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
        className="flex w-max gap-6 px-6 md:gap-10 md:px-10"
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
      >
        {doubled.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            ref={(el) => {
              itemsRef.current[i] = el;
            }}
            className="aspect-square w-[42vw] shrink-0 overflow-hidden rounded-2xl md:w-[20vw]"
          >
            <img
              src={img.src}
              alt={img.caption}
              className="h-full w-full object-cover sepia-[.15] saturate-[1.1]"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
}