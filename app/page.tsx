import Link from "next/link";
import { Phone, MapPin, Clock, ChevronRight } from "lucide-react";

// Inline SVG arrow / point shape used as a brand accent
function PointArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden>
      <path
        d="M8 72 L52 8 L68 8 L68 52 L24 72 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const menuCategories = [
  {
    title: "Pizza",
    items: [
      { name: "Cheese", price: "$12.00" },
      { name: "Pepperoni", price: "$14.50" },
      { name: "Sausage", price: "$14.50" },
      { name: "Deluxe", price: "$16.50" },
    ],
    note: "Additional toppings available — ask us.",
  },
  {
    title: "Sandwiches",
    items: [
      { name: "Meatball Sub", price: "$9.50" },
      { name: "Italian Sub", price: "$9.50" },
      { name: "Pizza Sub", price: "$9.50" },
    ],
    note: "All subs served hot.",
  },
  {
    title: "Sides",
    items: [
      { name: "Garlic Bread", price: "$3.50" },
      { name: "Fries", price: "$3.00" },
      { name: "Breadsticks", price: "$4.00" },
      { name: "Side Salad", price: "$4.00" },
    ],
    note: "",
  },
  {
    title: "Drinks",
    items: [
      { name: "Fountain Drink", price: "$2.50" },
      { name: "Bottled Drink", price: "$2.75" },
    ],
    note: "Free refills on dine-in fountain drinks.",
  },
];

const favorites = [
  {
    name: "Pepperoni Pizza",
    desc: "Classic. Always right.",
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=600&fit=crop",
  },
  {
    name: "Deluxe Pizza",
    desc: "The whole nine yards.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=600&fit=crop",
  },
  {
    name: "Meatball Sub",
    desc: "Stuffed and served hot.",
    img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&h=600&fit=crop",
  },
  {
    name: "Cheese Pizza",
    desc: "Simple done perfectly.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1800&h=900&fit=crop&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-charcoal-950/82" />

        {/* Large arrow background graphic */}
        <div className="absolute right-0 top-0 h-full flex items-center pointer-events-none overflow-hidden">
          <div className="opacity-[0.045] text-white">
            <PointArrow className="w-[600px] h-[600px]" />
          </div>
        </div>
        <div className="absolute right-24 top-0 h-full flex items-center pointer-events-none overflow-hidden">
          <div className="opacity-[0.025] text-white">
            <PointArrow className="w-[400px] h-[400px]" />
          </div>
        </div>

        {/* Content */}
        <div className="relative page-container py-32 md:py-40">
          {/* Est. badge */}
          <div className="inline-flex items-center gap-2 border border-red-500/40 text-red-400 font-heading font-bold text-xs uppercase tracking-[0.22em] px-4 py-2 mb-8">
            <span>Retro Pizza</span>
            <span className="text-red-500 mx-0.5">•</span>
            <span>Est. 1967</span>
            <span className="text-red-500 mx-0.5">•</span>
            <span>Coshocton, Ohio</span>
          </div>

          {/* Main headline */}
          <h1 className="font-heading font-bold text-white uppercase leading-none mb-3">
            <span className="text-7xl md:text-9xl block">Pizza Done</span>
            <span className="text-7xl md:text-9xl block">Right.</span>
          </h1>

          {/* Italic retro sub */}
          <p className="font-retro italic font-black text-red-400 text-4xl md:text-5xl mb-7 leading-tight">
            Since 1967.
          </p>

          {/* Subtext */}
          <p className="font-sans text-white/65 text-lg max-w-md mb-10 leading-relaxed">
            Fresh, classic pizza served right here in Coshocton for over half a
            century. No shortcuts. Same recipe.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link href="/menu" className="btn-red-lg">
              View Menu
            </Link>
            <a href="tel:+17406223157" className="btn-outline-white">
              <Phone size={16} />
              Call to Order
            </a>
          </div>

          {/* Service badges */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-10">
            {["Carryout", "Delivery", "Dine-In"].map((s) => (
              <span key={s} className="flex items-center gap-1.5 font-heading font-bold text-xs uppercase tracking-wider text-white/50">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERITAGE ─────────────────────────────────────────────── */}
      <section className="bg-cream-200 py-20 md:py-28">
        {/* Checkered top strip */}
        <div
          className="h-3 w-full mb-16"
          style={{
            backgroundImage:
              "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
            backgroundSize: "12px 12px",
          }}
        />

        <div className="page-container grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div>
            <span className="section-label block mb-3">Our Roots</span>
            <h2 className="font-heading font-bold text-charcoal-800 text-5xl md:text-6xl uppercase leading-tight mb-6">
              Same Recipe.<br />Same Point.
            </h2>
            <p className="font-sans text-charcoal-600 text-base leading-relaxed mb-4">
              Pizza Point opened in 1967 on Walnut Street with a simple idea: Coshocton
              deserved a real neighborhood pizza shop. Not a chain. Not a franchise.
              Just good pizza, made the same way every time, by people who actually
              live here.
            </p>
            <p className="font-sans text-charcoal-600 text-base leading-relaxed mb-8">
              The name says it all. Pizza — done right, to the point. We&apos;ve been at
              this corner of Coshocton for over fifty years, and we don&apos;t plan on
              going anywhere.
            </p>

            <blockquote className="pl-5 border-l-4 border-red-500">
              <p className="font-retro italic text-charcoal-700 text-xl leading-snug">
                &ldquo;Our roots run deep in Coshocton.<br />Same recipe. Same point.&rdquo;
              </p>
            </blockquote>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-red-500 hover:text-red-600 transition-colors mt-8"
            >
              Our Story <ChevronRight size={14} />
            </Link>
          </div>

          {/* Image + stamp */}
          <div className="relative">
            <div className="border-4 border-charcoal-800 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=650&fit=crop"
                alt="Pizza Point restaurant, Coshocton Ohio"
                className="w-full aspect-[4/3] object-cover"
              />
              {/* Checkered border at bottom of image */}
              <div
                className="h-3"
                style={{
                  backgroundImage:
                    "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
                  backgroundSize: "12px 12px",
                }}
              />
            </div>
            {/* Stamp badge */}
            <div className="absolute -bottom-5 -left-5 bg-red-500 px-6 py-4 shadow-lg">
              <p className="font-heading font-bold text-white/70 text-[10px] uppercase tracking-[0.2em]">
                Est.
              </p>
              <p className="font-heading font-bold text-white text-3xl uppercase leading-none">
                1967
              </p>
              <p className="font-heading font-bold text-white/70 text-[10px] uppercase tracking-[0.15em] mt-0.5">
                Coshocton, OH
              </p>
            </div>
            {/* Arrow accent */}
            <div className="absolute -top-4 -right-4 opacity-20 text-charcoal-700">
              <PointArrow className="w-16 h-16" />
            </div>
          </div>
        </div>
      </section>

      {/* ── MENU PREVIEW ─────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-charcoal-900">
        <div className="page-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <span className="section-label-light block mb-2">The Menu</span>
              <h2 className="section-title-white">Classic American Pizza</h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors shrink-0"
            >
              Full Menu <ChevronRight size={14} />
            </Link>
          </div>

          {/* 2×2 menu grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-charcoal-700">
            {menuCategories.map(({ title, items, note }) => (
              <div key={title} className="bg-charcoal-900 p-8 md:p-10">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="font-heading font-bold text-2xl uppercase text-white tracking-wider">
                    {title}
                  </h3>
                  <div className="flex-1 h-px bg-red-500/60" />
                </div>

                {/* Price list */}
                <div className="space-y-3">
                  {items.map(({ name, price }) => (
                    <div key={name} className="flex items-baseline gap-1">
                      <span className="font-sans font-medium text-cream-300 text-sm">
                        {name}
                      </span>
                      <span className="flex-1 border-b border-dotted border-charcoal-600 mx-2 mb-0.5" />
                      <span className="font-heading font-bold text-red-400 text-sm shrink-0">
                        {price}
                      </span>
                    </div>
                  ))}
                </div>

                {note && (
                  <p className="font-sans text-charcoal-500 text-xs mt-5 italic">
                    {note}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10 items-center justify-center">
            <Link href="/menu" className="btn-red-lg">
              View Full Menu
            </Link>
            <a href="tel:+17406223157" className="btn-outline-cream">
              <Phone size={14} />
              Call to Order
            </a>
          </div>
        </div>
      </section>

      {/* ── LOCAL FAVORITES ──────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-cream-200">
        <div className="page-container">
          <div className="mb-12">
            <span className="section-label block mb-2">Most Ordered</span>
            <h2 className="section-title">Local Favorites</h2>
            <div className="w-14 h-0.5 bg-red-500 mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {favorites.map(({ name, desc, img }) => (
              <div key={name} className="group overflow-hidden border border-charcoal-200 hover:border-red-500 transition-colors">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Checkered accent */}
                <div
                  className="h-1.5"
                  style={{
                    backgroundImage:
                      "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
                    backgroundSize: "8px 8px",
                  }}
                />
                <div className="bg-charcoal-800 px-4 py-4">
                  <h3 className="font-heading font-bold text-white text-xl uppercase leading-tight">
                    {name}
                  </h3>
                  <p className="font-sans text-charcoal-400 text-xs mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISIT ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-olive-600">
        <div className="page-container grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Info */}
          <div>
            <span className="section-label-olive block mb-3">Come See Us</span>
            <h2 className="section-title-white mb-8">
              301 Walnut St<br />Coshocton, Ohio
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-red-500 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-1">
                    Address
                  </p>
                  <p className="font-sans text-white/65 text-base">
                    301 Walnut St, Coshocton, OH 43812
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-red-500 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+17406223157"
                    className="font-sans text-white/65 text-base hover:text-red-300 transition-colors"
                  >
                    (740) 622-3157
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-red-500 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-1">
                    Hours
                  </p>
                  <div className="font-sans text-white/65 text-base space-y-0.5">
                    <p>Mon–Thu &nbsp;11:00 am – 9:00 pm</p>
                    <p>Fri–Sat &nbsp;&nbsp;&nbsp;11:00 am – 10:00 pm</p>
                    <p>Sunday &nbsp;&nbsp;12:00 pm – 8:00 pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="font-heading font-bold text-red-300 text-xs uppercase tracking-[0.2em]">
                Call ahead for pickup — (740) 622-3157
              </p>
            </div>
          </div>

          {/* Map card */}
          <div className="bg-cream-200 p-1 border-4 border-charcoal-800 shadow-2xl">
            <div
              className="h-2"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
                backgroundSize: "10px 10px",
              }}
            />
            <img
              src="https://images.unsplash.com/photo-1571407970349-bc81e71e5eac?w=700&h=500&fit=crop"
              alt="Pizza Point — Coshocton Ohio"
              className="w-full aspect-[4/3] object-cover"
            />
            <div
              className="h-2"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
                backgroundSize: "10px 10px",
              }}
            />
            <div className="px-5 py-4 text-center">
              <a
                href="https://maps.google.com/?q=301+Walnut+St+Coshocton+OH+43812"
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading font-bold text-xs uppercase tracking-wider text-red-500 hover:text-red-600 transition-colors"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARROW PATTERN / BRAND STATEMENT ─────────────────────── */}
      <section className="py-20 bg-cream-200 relative overflow-hidden">
        {/* Arrow pattern background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M10 70 L55 10 L70 10 L70 55 L25 70 Z' fill='none' stroke='%23444444' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            opacity: 0.065,
          }}
        />

        <div className="relative page-container text-center">
          <p className="font-heading font-bold text-charcoal-400 text-xs uppercase tracking-[0.3em] mb-5">
            Retro Pizza&nbsp;&nbsp;•&nbsp;&nbsp;Est. 1967&nbsp;&nbsp;•&nbsp;&nbsp;Coshocton, Ohio&nbsp;&nbsp;•&nbsp;&nbsp;301 Walnut St
          </p>
          <h2 className="font-heading font-bold text-charcoal-800 text-6xl sm:text-7xl md:text-8xl uppercase leading-none">
            Pizza Done
          </h2>
          <h2 className="font-heading font-bold text-red-500 text-6xl sm:text-7xl md:text-8xl uppercase leading-none">
            Right.
          </h2>
          <p className="font-retro italic font-black text-charcoal-400 text-2xl mt-6">
            Since 1967.
          </p>
        </div>
      </section>

      {/* ── CTA STRIP ────────────────────────────────────────────── */}
      <section className="py-16 bg-red-500">
        <div className="page-container text-center">
          <p className="section-label-light block mb-3">Ready for Pizza?</p>
          <h2 className="font-heading font-bold text-white text-5xl md:text-6xl uppercase mb-2">
            Call to Order
          </h2>
          <a
            href="tel:+17406223157"
            className="font-heading font-bold text-white text-5xl md:text-6xl uppercase hover:text-cream-200 transition-colors block"
          >
            (740) 622-3157
          </a>
          <p className="font-sans text-white/60 text-sm mt-5">
            Carryout &amp; delivery available &nbsp;·&nbsp; Coshocton, Ohio
          </p>
        </div>
      </section>
    </>
  );
}
