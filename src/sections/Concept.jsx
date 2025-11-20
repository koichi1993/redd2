// File: src/sections/Concept.jsx
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  "/redd2-drink-1.png",
  "/redd2-drink-2.png",
  "/redd2-drink-3.png",
];

export default function Concept() {
  const sectionRef = useRef(null);
  const [current, setCurrent] = useState(0);

  // Fade-in on scroll
  useEffect(() => {
    const el = sectionRef.current;
    gsap.set(el, { opacity: 0, y: 40 });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%", // when top of section hits 80% of viewport
          toggleActions: "play none none none",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-slide images
  useEffect(() => {
    if (SLIDES.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000); // 5s per image

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="concept"
      ref={sectionRef}
      className="section bg-black/95 border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-center">
        {/* Left: text */}
        <div className="space-y-4">
          <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
            Concept
          </p>

          <h2 className="font-display text-2xl md:text-3xl lg:text-[32px] font-semibold tracking-tight text-slate-50">
            An intimate bar for people who care about what&apos;s in the glass.
          </h2>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            Roppongi can be loud. REDD2 keeps a different pace: a small counter,
            tuned sound, and a back bar focused on Japanese craft gin and
            precise, classic cocktails. No rush, no shouting over the music –
            just measured drinks and quiet confidence.
          </p>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            It&apos;s the kind of place for a first drink, a last one before the
            final train, or a private evening with people who matter. The room
            is set for unhurried conversations and nights that don&apos;t need
            a feed or a story.
          </p>
        </div>

        {/* Right: auto-fading image slider */}
        <div className="relative h-[360px] md:h-[420px] lg:h-[460px]">
          <div className="absolute inset-0 rounded-3xl border border-slate-700/70 bg-slate-900/70 overflow-hidden">
            {SLIDES.map((src, index) => (
              <div
                key={src}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={src}
                  alt="REDD2 bar detail"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* subtle caption / indicator */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-between items-center px-5 text-[11px] text-slate-200">
            <span className="uppercase tracking-[0.2em]">
              Drinks &amp; Details
            </span>
            <div className="flex items-center gap-1.5">
              {SLIDES.map((_, index) => (
                <span
                  key={index}
                  className={`h-[3px] w-5 rounded-full transition-all ${
                    index === current
                      ? "bg-amber-200/90"
                      : "bg-slate-600/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
