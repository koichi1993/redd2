// File: src/sections/Private.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Private() {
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
      id="parties"
      ref={sectionRef}
      className="section bg-black border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-start">
        {/* Left: main copy */}
        <div className="space-y-4">
          <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
            Private Bookings
          </p>

          <h2 className="font-display text-2xl md:text-3xl lg:text-[32px] font-semibold tracking-tight text-slate-50">
            From a couple of seats at the counter to the whole room.
          </h2>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            REDD2 works just as well for a quiet drink as it does for a small
            celebration. Reserve a few seats at the counter, a block of tables,
            or – on selected days – the entire bar for a private event.
          </p>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300">
            Tell us the date, time, number of guests, and what kind of evening
            you have in mind. We&apos;ll suggest a layout, drinks plan, and
            timing that suits the night, whether it&apos;s something relaxed or
            closer to an after-party.
          </p>

          <button className="inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-medium bg-slate-50 text-slate-900 hover:bg-slate-200 transition">
            Inquire about a booking
          </button>

          <p className="text-[11px] md:text-xs text-slate-500">
            For larger groups and full bar rental, advance inquiry is recommended.
          </p>
        </div>

        {/* Right: options cards */}
        <div className="space-y-4 md:space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <h3 className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-2">
              Counter Reservations
            </h3>
            <p className="text-sm text-slate-100 mb-1.5">
              2–4 seats at the counter, reserved for your arrival.
            </p>
            <p className="text-xs text-slate-400">
              Perfect for dates, a first drink before dinner, or a last one
              before the final train.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <h3 className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-2">
              Small Groups
            </h3>
            <p className="text-sm text-slate-100 mb-1.5">
              Tables and counter space arranged for 4–10 guests.
            </p>
            <p className="text-xs text-slate-400">
              Birthdays, post-dinner drinks, casual celebrations and nights
              where everyone actually fits in one photo.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-black/90 px-4 py-4 md:px-5 md:py-5">
            <h3 className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90 mb-2">
              Private Use
            </h3>
            <p className="text-sm text-slate-100 mb-1.5">
              Full or partial bar rental for private events.
            </p>
            <p className="text-xs text-slate-400">
              Ideal for after-parties, launches, intimate gatherings or
              company events that feel more like a night out than a meeting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
