import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./lib/gsap";
import { useLenis } from "./hooks/useLenis";

import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Experience from "./components/Experience";
import RoomsCarousel from "./components/RoomsCarousel";
import Location from "./components/Location";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  useLenis();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    // detached background layer: drifts at a slower rate than the
    // foreground content, so background and content never feel "stuck"
    const ctx = gsap.context(() => {
      gsap.to(bgLayerRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!loading) {
      // refresh ScrollTrigger once real content has mounted
      const t = setTimeout(() => ScrollTrigger.refresh(), 100);
      return () => clearTimeout(t);
    }
  }, [loading]);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />

      {/* detached, decoupled background layer */}
      <div
        ref={bgLayerRef}
        className="fixed inset-[-15%] -z-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, #FBF6EA 0%, #F7F1E6 40%, #EFE2C9 100%)",
        }}
      />

      <div
        className={`relative transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Nav />
        <main>
          <Hero />
          <Story />
          <Gallery />
          <Experience />
          <RoomsCarousel />
          <Location />
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
