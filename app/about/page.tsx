import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About — Pizza Point, Est. 1967",
  description:
    "Pizza Point has been a Coshocton, Ohio institution since 1967. Same recipe, same point — a classic neighborhood pizza shop built to last.",
  alternates: { canonical: "https://pizzapoint1967.com/about" },
};

function Checkered() {
  return (
    <div
      className="h-3 w-full"
      style={{
        backgroundImage: "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
        backgroundSize: "12px 12px",
      }}
    />
  );
}

const values = [
  {
    title: "Classic",
    body: "We haven't changed the recipe. We don't plan to. Cheese, sauce, dough — made right every time. The classics are classic for a reason.",
  },
  {
    title: "Fresh",
    body: "Everything is made to order. We don't pre-make and let things sit. Hot food delivered the way pizza was meant to taste.",
  },
  {
    title: "Local",
    body: "We live here. We eat here. Pizza Point is a Coshocton business through and through — no franchise fees, no corporate menu, no shortcuts.",
  },
  {
    title: "Consistent",
    body: "The pizza you ordered in 1985 tastes the same today. Same point. That consistency is what brings families back generation after generation.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-24 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1600&h=700&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-charcoal-950/80" />
        <div className="relative page-container">
          <span className="section-label-light block mb-3">Coshocton, Ohio</span>
          <h1 className="font-heading font-bold text-white text-6xl md:text-7xl uppercase leading-none mb-3">
            Pizza Done<br />Right.
          </h1>
          <p className="font-retro italic font-black text-red-400 text-3xl">
            Since 1967.
          </p>
        </div>
      </section>

      <Checkered />

      {/* Stats bar */}
      <div className="bg-red-500">
        <div className="page-container py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { v: "1967", l: "Est. Coshocton, OH" },
              { v: "50+", l: "Years Serving" },
              { v: "301", l: "Walnut St" },
              { v: "Same", l: "Recipe. Always." },
            ].map(({ v, l }) => (
              <div key={l}>
                <p className="font-heading font-bold text-white text-3xl uppercase">{v}</p>
                <p className="font-sans text-white/60 text-xs uppercase tracking-wide mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 md:py-28 bg-cream-200">
        <div className="page-container grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-label block mb-3">Our Story</span>
            <h2 className="section-title mb-6">Built for Coshocton,<br />Since 1967</h2>
            <p className="section-body mb-4">
              Pizza Point started as a simple idea: Coshocton deserved its own real
              pizza shop. Not a franchise. Not a chain. A place that belonged to this
              town — on Walnut Street, made by locals, for locals.
            </p>
            <p className="section-body mb-4">
              From day one, the recipe was set. House sauce, fresh dough, quality
              cheese. Classic toppings, made to order. No pre-made, no shortcuts. Every
              pizza that goes out the door has to be right.
            </p>
            <p className="section-body mb-8">
              Over fifty years later, not much has changed. New faces come in, they
              become regulars. Their kids start coming in. Their kids&apos; kids. That
              consistency — the same pizza you remember — is what Pizza Point is built
              on.
            </p>

            <blockquote className="pl-5 border-l-4 border-red-500 mb-8">
              <p className="font-retro italic text-charcoal-700 text-xl leading-snug">
                &ldquo;Our roots run deep in Coshocton.<br />Same recipe. Same point.&rdquo;
              </p>
            </blockquote>

            <Link href="/menu" className="btn-red">
              View Our Menu
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { src: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=450&h=540&fit=crop", alt: "Fresh pizza at Pizza Point" },
              { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=450&h=360&fit=crop", alt: "Classic pizza, Coshocton" },
              { src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=450&h=360&fit=crop", alt: "Pizza Point specialty" },
              { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=450&h=540&fit=crop", alt: "Pizza done right" },
            ].map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden border border-charcoal-200 ${i % 2 === 1 ? "mt-6" : ""}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-44 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Name */}
      <section className="py-20 bg-charcoal-900 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M10 70 L55 10 L70 10 L70 55 L25 70 Z' fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            opacity: 0.04,
          }}
        />
        <div className="relative page-container max-w-3xl mx-auto text-center">
          <span className="section-label-light block mb-3">The Name</span>
          <h2 className="section-title-white mb-6">What&apos;s The Point?</h2>
          <p className="font-sans text-charcoal-300 text-base leading-relaxed mb-4">
            The name isn&apos;t accidental. &ldquo;Pizza Point&rdquo; is about precision — pizza
            done to the point, no fuss. It&apos;s also a nod to the sharp, pointed slice
            shape that defines every great pizza: that first perfect cut from the
            center, the point that gets picked up first.
          </p>
          <p className="font-sans text-charcoal-300 text-base leading-relaxed">
            The arrow in the logo points forward — always moving, always improving,
            while staying true to the original recipe. That&apos;s been the spirit of Pizza
            Point since 1967.
          </p>
          <div className="mt-10">
            <p className="font-retro italic font-black text-red-400 text-3xl">
              Same recipe. Same point.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-taupe-100 border-t border-taupe-200">
        <div className="page-container">
          <div className="text-center mb-12">
            <span className="section-label block mb-2">What We Stand For</span>
            <h2 className="section-title">How We Do Things</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ title, body }) => (
              <div key={title} className="bg-cream-200 p-6 border border-cream-300 border-l-4 border-l-red-500">
                <h3 className="font-heading font-bold text-charcoal-800 text-2xl uppercase mb-3">
                  {title}
                </h3>
                <p className="font-sans text-charcoal-500 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Checkered />
      <section className="py-14 bg-red-500">
        <div className="page-container text-center">
          <h2 className="font-heading font-bold text-white text-4xl uppercase mb-3">
            Come See Us on Walnut Street
          </h2>
          <p className="font-sans text-white/75 text-base max-w-sm mx-auto mb-7">
            301 Walnut St, Coshocton, OH — carryout, delivery, and dine-in available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+17406223157"
              className="inline-flex items-center justify-center gap-2 bg-white text-red-500 px-8 py-3.5 font-heading font-bold text-sm uppercase tracking-wider hover:bg-cream-200 transition-colors"
            >
              <Phone size={14} />
              (740) 622-3157
            </a>
            <Link href="/contact" className="btn-outline-white">
              Hours &amp; Directions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
