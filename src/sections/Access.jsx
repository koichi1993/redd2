// File: src/sections/Access.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Access() {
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
      id="access"
      ref={sectionRef}
      className="section bg-black/95 border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-start">
        {/* Left: address + hours */}
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
              Access
            </p>

            <h2 className="font-display text-2xl md:text-3xl lg:text-[32px] font-semibold tracking-tight text-slate-50">
              Roppongi, a few steps off the main street.
            </h2>
          </div>

          <div className="space-y-3 text-sm md:text-[15px] text-slate-200">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-1">
                Address
              </p>
              <p>
                {/* Replace with the exact address later */}
                Japan, 〒106-0032 Tokyo, Minato City, Roppongi, 7 Chome−14−17 六本木ＦＳビル 1F
              </p>
              <p className="text-xs text-slate-500 mt-1">
                
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-1">
                Nearest Station
              </p>
              <p>Roppongi Station &mdash; a few minutes on foot.</p>
              <p className="text-xs text-slate-500 mt-1">
                
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-1">
                Opening Hours
              </p>
              <p>Weekdays: 19:00 &ndash; Late</p>
              <p>Weekends &amp; holidays: 19:00 &ndash; Late</p>
              <p className="text-xs text-slate-500 mt-1">
                Hours may change for private events or special nights.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-500">
            <p>
              For reservations, private bookings, or details on specific dates,
              please contact the bar directly.
            </p>
          </div>
        </div>

        {/* Right: map card */}
        <div className="relative h-[260px] md:h-[340px] lg:h-[380px]">
          <div className="absolute inset-0 rounded-3xl border border-slate-700/70 bg-slate-900/80 overflow-hidden">
            {/* Replace the src with the real Google Maps embed for REDD2 */}
            <iframe
              title="Test Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.957469704542!2d139.731!3d35.6634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b4b3312d4bd%3A0x18546569a2e905c0!2sBar%20REDD2!5e0!3m2!1sen!2sjp!4v1700000000000!5m2!1sen!2sjp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />



            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
