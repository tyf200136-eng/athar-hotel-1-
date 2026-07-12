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
      x: dir * -30,
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setIndex((i) => (i + dir + rooms.length) % rooms.length);
        gsap.fromTo(
          card,
          { x: dir * 30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      },
    });
  };

  const handleBookNow = () => {
    window.dispatchEvent(
      new CustomEvent("athar:selectRoom", { detail: room.id })
    );
    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const room = rooms[index];

  return (
    <section
      id="rooms"
      className="w-full overflow-hidden bg-bg-alt py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center md:mb-20">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-accent-gold" />
            <span className="mb-3 block text-xs tracking-[0.3em] text-muted">
            المساكن الأجنحة
          </span>
            <span className="h-px w-8 bg-accent-gold" />
          </div>
          <h2 className="font-display text-3xl text-text md:text-5xl">
            أجنحة تسكن في الذاكرة
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            ثلاثة مساكن فقط، صُمم كل منها بعناية فائقة ليعزل حواسك عن صخب
            الحياة اليومية، ويمنحك توازن الروح في قلب طين الدرعية.
          </p>
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl items-center gap-4 md:gap-8">
          <button
            onClick={() => go(1)}
            aria-label="المسكن التالي"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/45 text-text transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-white/20 hover:text-accent md:flex"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 4l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            ref={cardRef}
            className="metallic-card w-full p-6 md:p-9"
            onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
            }}
          >
            <div className="flex flex-col items-stretch gap-8 md:flex-row md:gap-10">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-accent-gold/25 shadow-md md:w-1/2">
                <img
                  src={room.image}
                  alt={room.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out sepia-[.15] saturate-[1.1] group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-text/20 to-transparent" />
              </div>

              <div className="flex w-full flex-col justify-between md:w-1/2">
                <div>
                  <h3 className="font-display mb-3 text-2xl text-text md:text-3xl">
                    {room.name}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-muted">
                    {room.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-accent-gold/20 pt-6">
                  <div>
                    <span className="mb-0.5 block text-[11px] text-muted">
                      سعر الليلة الواحدة
                    </span>
                    <span className="font-display text-2xl font-bold text-accent">
                      من {room.price.toLocaleString("ar-SA")} ريال
                    </span>
                    <span className="text-[10px] text-muted"> / لليلة</span>
                  </div>

                  <button
                    onClick={handleBookNow}
                    className="flex items-center gap-2 rounded-xl bg-text px-5 py-3 text-xs font-bold text-bg shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
                  >
                    <span>طلب حجز</span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M4 12L12 4M12 4H6M12 4V10"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => go(-1)}
            aria-label="المسكن السابق"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/45 text-text transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-white/20 hover:text-accent md:flex"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path
                d="M7.5 4l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-3 md:hidden">
          <button
            onClick={() => go(1)}
            aria-label="المسكن التالي"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-gold/45 text-text"
          >
            ‹
          </button>
          <button
            onClick={() => go(-1)}
            aria-label="المسكن السابق"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-gold/45 text-text"
          >
            ›
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2.5">
          {rooms.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`الانتقال إلى المسكن ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-accent" : "w-2 bg-accent-gold/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}