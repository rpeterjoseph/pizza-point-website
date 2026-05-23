import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      {/* Red checkered strip */}
      <div
        className="h-3 w-full"
        style={{
          backgroundImage:
            "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Main footer */}
      <div className="bg-charcoal-900">
        <div className="page-container py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <div className="flex flex-col leading-none mb-4">
                <span className="font-retro italic font-black text-red-500 text-3xl leading-[0.88]">
                  Pizza
                </span>
                <span className="font-retro italic font-black text-red-500 text-3xl leading-[0.88]">
                  Point
                </span>
                <span className="font-heading text-charcoal-500 text-[10px] uppercase tracking-[0.2em] mt-2">
                  — Est. 1967 —
                </span>
              </div>
              <p className="font-sans text-charcoal-400 text-sm leading-relaxed max-w-xs">
                Classic pizza done right, in the heart of Coshocton, Ohio. Same
                recipe since 1967.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-charcoal-500 mb-5">
                Navigate
              </h4>
              <nav className="flex flex-col gap-3">
                {[
                  { href: "/", label: "Home" },
                  { href: "/menu", label: "Menu" },
                  { href: "/about", label: "About" },
                  { href: "/contact", label: "Contact" },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="font-heading font-bold text-sm uppercase tracking-wider text-charcoal-400 hover:text-red-400 transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-charcoal-500 mb-5">
                Find Us
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-red-500 shrink-0 mt-0.5" />
                  <p className="font-sans text-charcoal-400 text-sm leading-relaxed">
                    301 Walnut St<br />
                    Coshocton, OH 43812
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-red-500 shrink-0" />
                  <a
                    href="tel:+17406223157"
                    className="font-sans text-charcoal-400 text-sm hover:text-red-400 transition-colors"
                  >
                    (740) 622-3157
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={14} className="text-red-500 shrink-0 mt-0.5" />
                  <div className="font-sans text-charcoal-400 text-sm leading-relaxed">
                    <p>Mon–Thu: 11am – 9pm</p>
                    <p>Fri–Sat: 11am – 10pm</p>
                    <p>Sunday: 12pm – 8pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-charcoal-800">
          <div className="page-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-sans text-charcoal-600 text-xs">
              © {new Date().getFullYear()} Pizza Point. All rights reserved.
            </p>
            <p className="font-retro italic text-charcoal-500 text-xs">
              Serving Coshocton since 1967.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
