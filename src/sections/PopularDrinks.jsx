// File: src/sections/PopularDrinks.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const POPULAR_DRINKS = [
  {
    src: "/d1.png",
    name: "Akita Nishiki",
  },
  {
    src: "/d2.png",
    name: "Medicinal Gin and Tonic: Shiso",
  },
  {
    src: "/d3.png",
    name: "Medicinal Gin and Tonic: Gyudon",
  },
  {
    src: "/d4.png",
    name: "Medicinal Gin and Tonic: Kelp",
  },
  {
    src: "/d5.png",
    name: "Incense Forest",

  },
  {
    src: "/d6.png",
    name: "Nozawa GIN",

  },
  {
    src: "/d7.png",
    name: "Roppongi's Passion",

  },


];

export default function PopularDrinks() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const marqueeTlRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;

    // Fade-in on scroll
    gsap.set(sectionEl, { opacity: 0, y: 40 });

    const ctx = gsap.context(() => {
      gsap.to(sectionEl, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      // Horizontal marquee for the track
      if (trackRef.current) {
        marqueeTlRef.current = gsap.to(trackRef.current, {
          xPercent: -50, // because we duplicate the items
          ease: "none",
          duration: 30, // slower = more luxurious
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => {
      if (marqueeTlRef.current) {
        marqueeTlRef.current.kill();
      }
      ctx.revert();
    };
  }, []);

  const handleMouseEnterStrip = () => {
    if (marqueeTlRef.current) {
      marqueeTlRef.current.pause();
    }
  };

  const handleMouseLeaveStrip = () => {
    if (marqueeTlRef.current) {
      marqueeTlRef.current.play();
    }
  };

  // Duplicate the array so the xPercent -50% loop feels seamless
  const itemsForMarquee = [...POPULAR_DRINKS, ...POPULAR_DRINKS];

  return (
    <section
      id="popular-drinks"
      ref={sectionRef}
      className="section bg-black border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] tracking-[0.35em] uppercase text-slate-400">
              Popular Drinks
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-50">
              A few glasses you might see tonight.
            </h2>
          </div>
        </div>

        {/* Moving strip */}
        <div
          className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/80 py-4"
          onMouseEnter={handleMouseEnterStrip}
          onMouseLeave={handleMouseLeaveStrip}
        >
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex w-max gap-4 md:gap-6 px-4 md:px-6"
            >
              {itemsForMarquee.map((drink, index) => (
                <div
                  key={`${drink.name}-${index}`}
                  className="relative group h-40 w-40 md:h-52 md:w-52 lg:h-56 lg:w-56 shrink-0 rounded-2xl overflow-hidden border border-slate-700/70 bg-slate-900/70 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                >
                  <img
                    src={drink.src}
                    alt={drink.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Hover overlay (desktop; mobile will just see movement, no hover) */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-100 md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-[11px] tracking-[0.25em] uppercase text-amber-200/90">
                        {drink.name}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* subtle info text at bottom-right */}
          <div className="pointer-events-none absolute bottom-3 right-4 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Auto-scrolling · hover to pause
          </div>
        </div>
      </div>
    </section>
  );
}
