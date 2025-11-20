// File: src/components/Footer.jsx

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

        {/* Left: wordmark + location */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg tracking-[0.3em] uppercase text-slate-50">
              REDD<span className="text-[0.7em] align-top ml-[0.1em]">2</span>
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            Roppongi, Minato-ku, Tokyo &nbsp;·&nbsp; Cocktail &amp; Gin Bar
          </p>
        </div>

        {/* Right: social + copyright */}
        <div className="flex flex-col items-start gap-2 text-[11px] text-slate-500 md:items-end">

          {/* Instagram icon */}
          <a
            href="https://www.instagram.com/bar_redd_2?igshid=YmMyMTA2M2Y%3D"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-slate-400 group-hover:text-amber-200 transition"
            >
              <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zm-5 3c-2.757 0-5 2.243-5 5s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5zm0 2c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3zm4.5-3a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />
            </svg>
          </a>

          <p className="uppercase tracking-[0.25em]">
            © {new Date().getFullYear()} REDD2
          </p>

          <p className="text-[10px] text-slate-600">
            Site design for presentation purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
