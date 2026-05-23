import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, Clock, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Hours & Contact — Pizza Point, Coshocton OH",
  description:
    "Pizza Point is located at 301 Walnut St, Coshocton, Ohio. Call (740) 622-3157 for carryout, delivery, and dine-in hours.",
  alternates: { canonical: "https://pizzapoint1967.com/contact" },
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

const hours = [
  { day: "Monday", time: "11:00 am – 9:00 pm" },
  { day: "Tuesday", time: "11:00 am – 9:00 pm" },
  { day: "Wednesday", time: "11:00 am – 9:00 pm" },
  { day: "Thursday", time: "11:00 am – 9:00 pm" },
  { day: "Friday", time: "11:00 am – 10:00 pm" },
  { day: "Saturday", time: "11:00 am – 10:00 pm" },
  { day: "Sunday", time: "12:00 pm – 8:00 pm" },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal-900 pt-10 pb-14 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M10 70 L55 10 L70 10 L70 55 L25 70 Z' fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            opacity: 0.03,
          }}
        />
        <div className="relative page-container">
          <span className="section-label-light block mb-2">Pizza Point</span>
          <h1 className="font-heading font-bold text-white text-6xl md:text-7xl uppercase leading-none mb-3">
            Find Us
          </h1>
          <p className="font-retro italic text-red-400 text-2xl mb-6">
            301 Walnut St, Coshocton, Ohio
          </p>
          <a href="tel:+17406223157" className="btn-red">
            <Phone size={14} />
            (740) 622-3157
          </a>
        </div>
      </section>

      <Checkered />

      {/* Main content */}
      <section className="py-16 md:py-24 bg-cream-200">
        <div className="page-container grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Contact info + hours */}
          <div className="lg:col-span-2 space-y-10">

            {/* Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address */}
              <div className="bg-white border border-charcoal-200 border-l-4 border-l-red-500 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-red-500 flex items-center justify-center">
                    <MapPin size={14} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-charcoal-800 text-sm uppercase tracking-wider">
                    Address
                  </h3>
                </div>
                <p className="font-sans text-charcoal-600 text-base leading-relaxed">
                  301 Walnut St<br />
                  Coshocton, OH 43812
                </p>
                <a
                  href="https://maps.google.com/?q=301+Walnut+St+Coshocton+OH+43812"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-heading font-bold text-xs uppercase tracking-wider text-red-500 hover:text-red-600 transition-colors mt-3"
                >
                  Get Directions <ChevronRight size={12} />
                </a>
              </div>

              {/* Phone */}
              <div className="bg-white border border-charcoal-200 border-l-4 border-l-red-500 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-red-500 flex items-center justify-center">
                    <Phone size={14} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-charcoal-800 text-sm uppercase tracking-wider">
                    Phone
                  </h3>
                </div>
                <a
                  href="tel:+17406223157"
                  className="font-sans text-charcoal-600 text-base hover:text-red-500 transition-colors"
                >
                  (740) 622-3157
                </a>
                <p className="font-sans text-charcoal-400 text-sm mt-2 leading-snug">
                  Call ahead for carryout.<br />Delivery available in Coshocton.
                </p>
              </div>
            </div>

            {/* Hours table */}
            <div className="bg-white border border-charcoal-200 overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-charcoal-100 bg-charcoal-50">
                <Clock size={15} className="text-red-500" />
                <h3 className="font-heading font-bold text-charcoal-800 text-sm uppercase tracking-wider">
                  Hours of Operation
                </h3>
              </div>
              <div className="divide-y divide-charcoal-100">
                {hours.map(({ day, time }) => {
                  const isWeekend = day === "Friday" || day === "Saturday" || day === "Sunday";
                  return (
                    <div
                      key={day}
                      className={`flex items-center justify-between px-6 py-3 ${isWeekend ? "bg-red-50" : ""}`}
                    >
                      <span className={`font-heading font-bold text-sm uppercase tracking-wide ${isWeekend ? "text-red-600" : "text-charcoal-700"}`}>
                        {day}
                      </span>
                      <span className="font-sans text-charcoal-600 text-sm">{time}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order options */}
            <div>
              <h3 className="font-heading font-bold text-charcoal-800 text-xl uppercase mb-4">
                How to Order
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: "Carryout", desc: "Call ahead. Your order will be hot and ready when you arrive at 301 Walnut St." },
                  { title: "Delivery", desc: "We deliver within Coshocton. Call to check delivery availability and minimum." },
                  { title: "Dine-In", desc: "Come in and sit down. Families welcome. Come hungry." },
                ].map(({ title, desc }) => (
                  <div key={title} className="bg-cream-100 border border-cream-300 p-5">
                    <h4 className="font-heading font-bold text-charcoal-800 text-lg uppercase mb-2">
                      {title}
                    </h4>
                    <p className="font-sans text-charcoal-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">

            {/* Call box */}
            <div className="bg-red-500 p-6 text-center">
              <p className="font-heading font-bold text-white/70 text-xs uppercase tracking-[0.2em] mb-1">
                Call to Order
              </p>
              <a
                href="tel:+17406223157"
                className="font-heading font-bold text-white text-3xl uppercase block hover:text-cream-200 transition-colors"
              >
                (740) 622-3157
              </a>
              <p className="font-sans text-white/60 text-xs mt-3">
                Carryout &amp; delivery available
              </p>
            </div>

            {/* Directions box */}
            <div className="bg-charcoal-900 p-6">
              <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
                Location
              </p>
              <p className="font-sans text-charcoal-300 text-sm leading-relaxed mb-4">
                We&apos;re on Walnut Street in downtown Coshocton — easy to find, easy to
                park. Look for the red checkered sign.
              </p>
              <p className="font-sans text-charcoal-400 text-sm mb-5">
                301 Walnut St<br />
                Coshocton, OH 43812
              </p>
              <a
                href="https://maps.google.com/?q=301+Walnut+St+Coshocton+OH+43812"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-red w-full text-xs py-2"
              >
                Open in Google Maps
              </a>
            </div>

            {/* Menu link */}
            <div className="border border-charcoal-200 p-5 text-center">
              <p className="font-sans text-charcoal-500 text-sm mb-3">
                Check out our full menu before you call.
              </p>
              <Link href="/menu" className="btn-outline-charcoal w-full text-xs py-2">
                View Full Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Arrow pattern brand strip */}
      <section className="py-12 bg-cream-200 relative overflow-hidden border-t border-charcoal-100">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M10 70 L55 10 L70 10 L70 55 L25 70 Z' fill='none' stroke='%23444444' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            opacity: 0.06,
          }}
        />
        <div className="relative page-container text-center">
          <p className="font-heading font-bold text-charcoal-400 text-xs uppercase tracking-[0.3em] mb-4">
            Retro Pizza &nbsp;·&nbsp; Est. 1967 &nbsp;·&nbsp; Coshocton, Ohio
          </p>
          <p className="font-retro italic font-black text-charcoal-700 text-3xl">
            Same recipe. Same point.
          </p>
        </div>
      </section>

      <Checkered />
      <section className="py-12 bg-red-500">
        <div className="page-container text-center">
          <h2 className="font-heading font-bold text-white text-4xl uppercase mb-4">
            We&apos;ll See You Soon
          </h2>
          <a
            href="tel:+17406223157"
            className="inline-flex items-center gap-2 bg-white text-red-500 px-10 py-4 font-heading font-bold text-lg uppercase hover:bg-cream-200 transition-colors"
          >
            <Phone size={18} />
            (740) 622-3157
          </a>
        </div>
      </section>
    </>
  );
}
