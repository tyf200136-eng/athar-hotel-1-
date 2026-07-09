import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = "athar-preloader-shown";

export default function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const holeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      onComplete();
      setHidden(true);
      return;
    }
    setVisible(true);
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          onComplete();
          setHidden(true);
        },
      });
    };

    if (prefersReducedMotion()) {
      const t = setTimeout(finish, 400);
      return () => clearTimeout(t);
    }

    let tl: gsap.core.Timeline | undefined;

    // gsap.context scopes every tween created inside it, so ctx.revert()
    // below reliably kills them — this is what prevents React StrictMode's
    // double-invoked effect from running two competing timelines at once.
    const ctx = gsap.context(() => {
      tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        // وقفة قصيرة يشوف فيها المستخدم الثقب صغير
        .to({}, { duration: 0.9 })
        .to(labelRef.current, { opacity: 0, duration: 0.3 })
        // الزوم: الثقب يكبر ويبتلع الشاشة
        .to(
          holeRef.current,
          {
            scale: 16,
            duration: 1.4,
            ease: "power3.in",
          },
          "<"
        )
        .add(finish, "-=0.3");
    }, rootRef);

    const skip = () => {
      tl?.kill();
      finish();
    };
    const root = rootRef.current;
    root?.addEventListener("click", skip);

    return () => {
      root?.removeEventListener("click", skip);
      ctx.revert();
    };
  }, [visible, onComplete]);

  if (!visible || hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#1b1712]"
      role="button"
      aria-label="تخطي شاشة التحميل"
    >
      {/* تعريف شكل ثقب المفتاح كـ clipPath */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="keyhole" clipPathUnits="userSpaceOnUse">
            <circle cx="200" cy="150" r="95" />
            <polygon points="140,150 260,150 300,420 100,420" />
          </clipPath>
        </defs>
      </svg>

      {/* الحاوية المقصوصة بشكل ثقب المفتاح، تحتوي على المشهد */}
      <div
        ref={holeRef}
        className="relative h-[420px] w-[400px]"
        style={{ clipPath: "url(#keyhole)", transformOrigin: "50% 47%" }}
      >
        <svg
          viewBox="0 0 400 420"
          className="h-full w-full"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7F1E6" />
              <stop offset="55%" stopColor="#EFE2C9" />
              <stop offset="100%" stopColor="#D8C79E" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="400" height="420" fill="url(#sky)" />
          {/* نخيل يمين ويسار الممشى */}
          {[70, 330].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="260" x2={x} y2="330" stroke="#3A3226" strokeWidth="4" />
              <path
                d={`M${x} 260 Q${x - 35} 240 ${x - 55} 250 M${x} 260 Q${x + 35} 240 ${x + 55} 250 M${x} 260 Q${x - 25} 225 ${x - 40} 210 M${x} 260 Q${x + 25} 225 ${x + 40} 210`}
                stroke="#3A3226"
                strokeWidth="4"
                fill="none"
              />
            </g>
          ))}
          {/* الممشى */}
          <polygon points="170,330 230,330 260,420 140,420" fill="#EFE6D3" />
        </svg>
      </div>

      <div
        ref={labelRef}
        className="pointer-events-none absolute bottom-24 flex flex-col items-center gap-4 px-6 text-center opacity-0"
      >
        <p className="max-w-xs text-xs tracking-[0.25em] text-[#EFE6D3]/80 md:text-sm">
          افتح الباب على أثر لا يُنسى
        </p>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#C9A876" strokeWidth="1.6" />
          <line x1="12" y1="12" x2="22" y2="22" stroke="#C9A876" strokeWidth="1.6" />
          <line x1="17" y1="17" x2="20" y2="14" stroke="#C9A876" strokeWidth="1.6" />
        </svg>
      </div>
    </div>
  );
}