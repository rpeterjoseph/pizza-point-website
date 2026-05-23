"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Checkered strip */}
      <div
        className="h-2 w-full fixed top-0 left-0 z-50"
        style={{
          backgroundImage:
            "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
          backgroundSize: "10px 10px",
        }}
      />

      <header
        className={`fixed top-2 left-0 right-0 z-40 bg-cream-200 border-b border-charcoal-200 transition-shadow duration-200 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="page-container flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex flex-col leading-none">
              <span className="font-retro italic font-black text-red-500 text-xl leading-[0.88]">
                Pizza
              </span>
              <span className="font-retro italic font-black text-red-500 text-xl leading-[0.88]">
                Point
              </span>
            </div>
            <div className="w-px h-9 bg-charcoal-200" />
            <div className="flex flex-col gap-0.5">
              <span className="font-heading text-charcoal-500 text-[9px] uppercase tracking-[0.18em]">
                Est. 1967
              </span>
              <span className="font-heading text-charcoal-400 text-[9px] uppercase tracking-[0.18em]">
                Coshocton, OH
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-heading font-bold text-sm uppercase tracking-wider text-charcoal-700 hover:text-red-500 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+17406223157"
              className="flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-charcoal-700 hover:text-red-500 transition-colors"
            >
              <Phone size={14} className="text-red-500" />
              (740) 622-3157
            </a>
            <Link href="/menu" className="btn-red text-xs py-2 px-5">
              Order Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-charcoal-700"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-[66px]" />

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-charcoal-950/50"
            onClick={() => setOpen(false)}
          />
          <div className="w-72 bg-cream-200 h-full flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal-200">
              <div className="flex flex-col leading-none">
                <span className="font-retro italic font-black text-red-500 text-2xl leading-[0.88]">
                  Pizza
                </span>
                <span className="font-retro italic font-black text-red-500 text-2xl leading-[0.88]">
                  Point
                </span>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 text-charcoal-600">
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col px-6 py-6 gap-1">
              {[{ href: "/", label: "Home" }, ...navLinks].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="font-heading font-bold text-lg uppercase tracking-wider text-charcoal-700 hover:text-red-500 transition-colors py-3 border-b border-charcoal-100"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Call */}
            <div className="px-6 py-4 mt-auto border-t border-charcoal-200">
              <a
                href="tel:+17406223157"
                className="btn-red w-full"
              >
                <Phone size={14} />
                (740) 622-3157
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
