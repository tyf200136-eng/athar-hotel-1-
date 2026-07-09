import { useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { rooms } from "../data/content";

export default function RoomsCarousel() {
  const [index, setIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);

  const go = (dir: 1 | -1) => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      x: dir * -40,
      opacity: 0,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setIndex((i) => (i + dir + rooms.length) % rooms.length);
        gsap.fromTo(
          card,
          { x: dir * 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
        );
      },
    });
  };

  const room = rooms[index];

  return (
    <section id="rooms" className="w-full py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
          المساكن
        </span>
        <h2 className="font-display mb-12 text-3xl text-text md:text-4xl">
          مساحات تروي حكايتها
        </h2>

        <div className="relative flex items-center justify-center gap-4 md:gap-8">
          <button
            onClick={() => go(1)}
            aria-label="المسكن التالي"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/50 bg-white/30 text-accent backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md md:flex"
          >
            ‹
          </button>

          <div
            ref={cardRef}
            className="metallic-card w-full max-w-2xl"
            onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
            }}
          >
            <img
              src={room.image}
              alt={room.name}
              className="h-[280px] w-full object-cover sepia-[.15] saturate-[1.1] md:h-[380px]"
            />
            <div className="relative flex flex-col gap-3 px-8 py-8">
              <h3 className="font-display text-2xl text-text md:text-3xl">
                {room.name}
              </h3>
              <p className="max-w-md text-sm leading-7 text-muted md:text-base">
                {room.description}
              </p>
              <p className="mt-2 font-bold text-accent">
                من {room.price.toLocaleString("ar-SA")} ريال / الليلة
              </p>
            </div>
          </div>

          <button
            onClick={() => go(-1)}
            aria-label="المسكن السابق"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/50 bg-white/30 text-accent backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md md:flex"
          >
            ›
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-3 md:hidden">
          <button
            onClick={() => go(1)}
            aria-label="المسكن التالي"
            className="h-11 w-11 rounded-full border border-accent-gold/50 bg-white/30 text-accent backdrop-blur"
          >
            ‹
          </button>
          <button
            onClick={() => go(-1)}
            aria-label="المسكن السابق"
            className="h-11 w-11 rounded-full border border-accent-gold/50 bg-white/30 text-accent backdrop-blur"
          >
            ›
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {rooms.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                i === index ? "bg-accent" : "bg-accent-gold/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
