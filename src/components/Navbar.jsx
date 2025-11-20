// File: src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-30">
      <div className="backdrop-blur-md bg-black/60">
        <div className="mx-auto flex items-center justify-between px-4 md:px-8 lg:px-16 py-4">
          {/* Left: Name / wordmark */}
          <div className="flex items-center gap-2">
            <span className="font-display text-xl md:text-2xl tracking-[0.28em] uppercase text-slate-50">
              REDD<span className="text-[0.7em] align-top ml-[0.1em]">2</span>
            </span>
          </div>

          {/* Right: Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.2em] uppercase text-slate-200">
            <a href="#concept" className="hover:text-amber-200 transition">
              Concept
            </a>
            <a href="#menu" className="hover:text-amber-200 transition">
              Menu
            </a>
            <a href="#music" className="hover:text-amber-200 transition">
              Music
            </a>
            <a href="#parties" className="hover:text-amber-200 transition">
              Private
            </a>
            <a href="#access" className="hover:text-amber-200 transition">
              Access
            </a>
          </nav>

          {/* Right: Mobile hamburger */}
          <button
            type="button"
            onClick={toggleMenu}
            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-500/60 px-3 py-2 text-slate-100"
            aria-label="Toggle navigation menu"
          >
            {/* Simple hamburger icon */}
            <div className="space-y-1">
              <span
                className={`block h-[2px] w-5 bg-slate-100 transition-transform ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 bg-slate-100 transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-5 bg-slate-100 transition-transform ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-slate-700/60">
          <nav className="px-4 py-4 space-y-3 text-xs tracking-[0.25em] uppercase text-slate-100">
            <a
              href="#concept"
              onClick={closeMenu}
              className="block py-1 hover:text-amber-200 transition"
            >
              Concept
            </a>
            <a
              href="#menu"
              onClick={closeMenu}
              className="block py-1 hover:text-amber-200 transition"
            >
              Menu
            </a>
            <a
              href="#music"
              onClick={closeMenu}
              className="block py-1 hover:text-amber-200 transition"
            >
              Music
            </a>
            <a
              href="#parties"
              onClick={closeMenu}
              className="block py-1 hover:text-amber-200 transition"
            >
              Private
            </a>
            <a
              href="#access"
              onClick={closeMenu}
              className="block py-1 hover:text-amber-200 transition"
            >
              Access
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
