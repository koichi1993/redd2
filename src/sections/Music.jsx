// File: src/sections/Music.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Music() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    gsap.set(el, { opacity: 0, y: 40 });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="music"
      ref={sectionRef}
      className="section bg-black/95 border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-center">
        {/* Left: text */}
        <div className="space-y-4">
          <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
            Music &amp; Atmosphere
          </p>

          <h2 className="font-display text-2xl md:text-3xl lg:text-[32px] font-semibold tracking-tight text-slate-50">
            A bar with a DJ booth, not a club pretending to be a bar.
          </h2>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            The sound at REDD2 is tuned for warmth, not volume. Enough weight
            in the low end to feel the music, with the highs kept soft so you
            can still hear the person next to you without leaning in and
            shouting.
          </p>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            Sets move from relaxed early-evening tracks to deeper late-night
            selections, but the rule stays the same: the drinks and the people
            at the counter come first, the playlist follows.
          </p>

          <p className="text-[11px] md:text-xs tracking-[0.25em] uppercase text-slate-500">
            DJ-focused · Warm sound · Late hours
          </p>
        </div>

        {/* Right: single elegant image */}
        <div className="relative h-[260px] md:h-[340px] lg:h-[380px]">
          <div className="absolute inset-0 rounded-3xl border border-slate-700/70 bg-slate-900/70 overflow-hidden">
            <img
              src="/redd2-music-1.png" // put a DJ / atmosphere photo here
              alt="Music and atmosphere at REDD2"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
