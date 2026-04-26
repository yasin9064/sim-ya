"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about",      label: "About" },
  { href: "#menu",       label: "Menu" },
  { href: "#experience", label: "Experience" },
  { href: "#reserve",    label: "Reserve" },
];

export default function Navbar() {
  const [active, setActive] = useState("#about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── Desktop Top Navigation ─────────────────────────── */}
      <nav
        className={`hidden md:flex fixed top-0 w-full z-50 justify-between items-center px-8 py-5 max-w-screen-2xl mx-auto left-0 right-0 transition-all duration-300 ${
          scrolled
            ? "bg-neutral-950/90 backdrop-blur-xl border-b border-red-900/20 shadow-2xl shadow-black/40"
            : "bg-transparent"
        }`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="text-2xl font-serif-brand font-light tracking-tighter text-white hover:text-[#d3c5aa] transition-colors"
        >
          Sim-ya
        </a>

        {/* Links */}
        <div className="flex gap-8">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setActive(href)}
              className={`font-serif-brand text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white/5 active:scale-95 ${
                active === href
                  ? "text-red-600 border-b border-red-600 pb-1"
                  : "text-neutral-400 hover:text-red-500"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#reserve"
          className="font-serif-brand text-sm tracking-widest uppercase text-red-700 hover:text-red-500 transition-colors"
        >
          Book a Table
        </a>
      </nav>

      {/* ── Mobile Bottom Navigation ───────────────────────── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-6 py-4 bg-neutral-950/90 backdrop-blur-lg z-50 rounded-t-3xl border-t border-red-900/10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)]"
        aria-label="Mobile navigation"
      >
        <a
          href="#hero"
          className="flex flex-col items-center justify-center text-red-500 bg-red-950/20 rounded-full px-4 py-1 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined mb-1" style={{ fontSize: 22 }}>home</span>
          <span className="text-[10px] font-medium uppercase tracking-widest">Home</span>
        </a>
        <a
          href="#menu"
          className="flex flex-col items-center justify-center text-neutral-500 hover:text-red-400 active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined mb-1" style={{ fontSize: 22 }}>restaurant_menu</span>
          <span className="text-[10px] font-medium uppercase tracking-widest">Menu</span>
        </a>
        <a
          href="#reserve"
          className="flex flex-col items-center justify-center text-neutral-500 hover:text-red-400 active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined mb-1" style={{ fontSize: 22 }}>calendar_month</span>
          <span className="text-[10px] font-medium uppercase tracking-widest">Book</span>
        </a>
        <a
          href="#contact"
          className="flex flex-col items-center justify-center text-neutral-500 hover:text-red-400 active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined mb-1" style={{ fontSize: 22 }}>call</span>
          <span className="text-[10px] font-medium uppercase tracking-widest">Contact</span>
        </a>
      </nav>
    </>
  );
}
