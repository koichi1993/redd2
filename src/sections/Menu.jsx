// File: src/sections/Menu.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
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
      id="menu"
      ref={sectionRef}
      className="section bg-black border-t border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-3 max-w-xl">
          <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
            Signature Drinks &amp; Gin
          </p>

          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-50">
            Classic builds, Japanese gin, and quiet showmanship.
          </h2>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            The list changes with the bottles behind the counter, but the idea
            is simple: clean, spirit-forward drinks, seasonal twists, and
            Japanese craft gin at the center of the back bar.
          </p>
        </div>

        {/* Drinks grid */}
        <div className="grid gap-4 md:gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <p className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-1">
              House Gin &amp; Tonic
            </p>
            <p className="text-sm text-slate-100 mb-2">
              Japanese craft gin, tailored tonic, built slow over clear ice.
            </p>
            <p className="text-xs text-slate-400">
              Ask for dry, citrus-forward, or something softer – the build
              adjusts to your preference.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <p className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-1">
              Classics, Done Precisely
            </p>
            <p className="text-sm text-slate-100 mb-2">
              Martinis, Negronis, highballs – classic ratios, cold glassware,
              and attention to detail.
            </p>
            <p className="text-xs text-slate-400">
              Tell the bartender your base spirit and mood. The rest is handled.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <p className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-1">
              Seasonal &amp; Off-Menu
            </p>
            <p className="text-sm text-slate-100 mb-2">
              Limited bottles, seasonal fruits, and one-off builds that don&apos;t
              always make it to a printed list.
            </p>
            <p className="text-xs text-slate-400">
              If you see something interesting on the back bar, just ask.
            </p>
          </div>
        </div>

        {/* Small note */}
        <p className="text-[11px] md:text-xs text-slate-500">
          Full menu, bottle list, and non-alcoholic options are available at the
          bar. Prices may vary by bottle and season.
        </p>
      </div>
    </section>
  );
}
