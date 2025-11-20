// File: src/sections/Hero.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const contentRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    // Start completely hidden
    gsap.set(contentRef.current, { opacity: 0, y: 40 });

    const handleScroll = () => {
      if (hasAnimatedRef.current) return;
      if (window.scrollY > 0) {
        hasAnimatedRef.current = true;

        gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 4,       // slower fade/slide
        ease: "power3.out",  // smoother easing
        });

      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="hero-redd2 relative flex items-center justify-center px-4 md:px-8 lg:px-16">
      {/* very subtle bottom gradient just to help text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Content wrapper (hidden at first, appears after scroll) */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-3xl text-center space-y-5"
      >
        <p className="text-[11px] tracking-[0.35em] uppercase text-slate-300">
          Cocktail &amp; Gin Bar · Roppongi
        </p>

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-50">
        Quietly extravagant nights.
        </h1>


        <p className="text-sm md:text-base text-slate-200 max-w-xl mx-auto">
          An intimate music bar for serious drinks – Japanese craft gin, precise
          classic cocktails, and a marble counter made for unhurried
          conversations.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button className="inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-medium bg-slate-50 text-slate-900 hover:bg-slate-200 transition">
            Reserve a Table
          </button>
          <button className="inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-medium border border-amber-200/80 text-slate-100 hover:bg-black/30 transition">
            Private Bookings
          </button>
        </div>
      </div>

      {/* Scroll hint at bottom (kept minimal) */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-[11px] text-slate-300/80">
          <span>Scroll</span>
          <span className="h-7 w-[1px] bg-slate-400/60" />
        </div>
      </div>
    </header>
  );
}
