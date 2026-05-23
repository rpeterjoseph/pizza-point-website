import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Menu — Pizza Point, Coshocton OH",
  description:
    "Pizza Point's full menu — classic pizza, meatball subs, Italian subs, sides, and drinks. Serving Coshocton, Ohio since 1967. Call (740) 622-3157.",
  alternates: { canonical: "https://pizzapoint1967.com/menu" },
};

function Checkered() {
  return (
    <div
      className="h-3 w-full shrink-0"
      style={{
        backgroundImage:
          "repeating-conic-gradient(#D7392F 0% 25%, #ffffff 0% 50%)",
        backgroundSize: "12px 12px",
      }}
    />
  );
}

const menuSections = [
  {
    id: "pizza",
    title: "Pizza",
    tagline: "Made to order. Every time.",
    items: [
      { name: "Cheese", desc: "House tomato sauce, fresh mozzarella.", price: "$12.00" },
      { name: "Pepperoni", desc: "Classic — sauce, mozzarella, pepperoni.", price: "$14.50" },
      { name: "Sausage", desc: "Italian sausage, sauce, mozzarella.", price: "$14.50" },
      { name: "Veggie", desc: "Peppers, onion, mushrooms, olives, sauce, mozzarella.", price: "$14.50" },
      { name: "Meat Lovers", desc: "Pepperoni, sausage, ham, bacon.", price: "$16.50" },
      { name: "Deluxe", desc: "The works — ask us what's on it today.", price: "$16.50" },
    ],
    note: "All pizzas made fresh to order. Additional toppings available — ask when you call.",
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    tagline: "Stuffed. Served hot.",
    items: [
      { name: "Meatball Sub", desc: "Housemade meatballs, marinara, provolone — baked hot.", price: "$9.50" },
      { name: "Italian Sub", desc: "Salami, capicola, ham, provolone, peppers, oil.", price: "$9.50" },
      { name: "Pizza Sub", desc: "Pepperoni, sauce, mozzarella — classic combo.", price: "$9.50" },
      { name: "Steak Sub", desc: "Shaved steak, peppers, onions, provolone.", price: "$9.50" },
    ],
    note: "All subs served on a toasted hoagie roll. Extra sauce available.",
  },
  {
    id: "sides",
    title: "Sides",
    tagline: "",
    items: [
      { name: "Garlic Bread", desc: "Fresh bread, garlic butter.", price: "$3.50" },
      { name: "Breadsticks", desc: "Baked breadsticks with marinara dip.", price: "$4.00" },
      { name: "Fries", desc: "Classic crispy fries.", price: "$3.00" },
      { name: "Cheesy Fries", desc: "Fries topped with melted cheese.", price: "$3.75" },
      { name: "Side Salad", desc: "Lettuce, tomato, cucumber, dressing.", price: "$4.00" },
      { name: "Onion Rings", desc: "Golden fried, served with dip.", price: "$3.75" },
    ],
    note: "",
  },
  {
    id: "drinks",
    title: "Drinks",
    tagline: "",
    items: [
      { name: "Fountain Drink", desc: "Regular or large — free refills dine-in.", price: "$2.50" },
      { name: "Bottled Drink", desc: "Assorted — ask what we have.", price: "$2.75" },
    ],
    note: "",
  },
];

export default function MenuPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal-900 pt-10 pb-16 relative overflow-hidden">
        {/* Arrow bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M10 70 L55 10 L70 10 L70 55 L25 70 Z' fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            opacity: 0.03,
          }}
        />
        <div className="relative page-container">
          <p className="section-label-light block mb-2">Pizza Point — Coshocton, OH</p>
          <h1 className="font-heading font-bold text-white text-6xl md:text-7xl uppercase leading-none mb-3">
            Our Menu
          </h1>
          <p className="font-retro italic font-black text-red-400 text-2xl mb-6">
            Est. 1967 — Same recipe. Same point.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+17406223157" className="btn-red">
              <Phone size={14} />
              Call to Order
            </a>
            <p className="font-sans text-charcoal-400 text-sm flex items-center">
              (740) 622-3157 &nbsp;·&nbsp; Carryout &amp; Delivery Available
            </p>
          </div>
        </div>
      </section>

      <Checkered />

      {/* Category pills */}
      <div className="bg-cream-100 border-b border-charcoal-200 py-3 sticky top-[66px] z-30">
        <div className="page-container overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {menuSections.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="menu-pill">
                {title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div className="bg-cream-200 py-16">
        <div className="page-container max-w-3xl">

          {/* Masthead title */}
          <div className="text-center mb-14 pb-10 border-b-2 border-charcoal-200">
            <p className="font-heading font-bold text-xs uppercase tracking-[0.3em] text-charcoal-400 mb-3">
              Pizza Point &nbsp;·&nbsp; 301 Walnut St, Coshocton, OH &nbsp;·&nbsp; (740) 622-3157
            </p>
            <h2 className="font-heading font-bold text-charcoal-800 text-5xl md:text-6xl uppercase">
              Full Menu
            </h2>
            <p className="font-retro italic text-charcoal-500 text-lg mt-2">
              — Est. 1967 —
            </p>
          </div>

          <div className="space-y-14">
            {menuSections.map(({ id, title, tagline, items, note }) => (
              <section key={id} id={id} className="scroll-mt-36">
                {/* Section header */}
                <div className="flex items-center gap-4 mb-2">
                  <h2 className="font-heading font-bold text-charcoal-900 text-4xl uppercase tracking-wider">
                    {title}
                  </h2>
                  <div className="flex-1 h-0.5 bg-red-500" />
                </div>
                {tagline && (
                  <p className="font-retro italic text-charcoal-500 text-base mb-6">
                    {tagline}
                  </p>
                )}
                {!tagline && <div className="mb-6" />}

                {/* Items */}
                <div className="space-y-0">
                  {items.map(({ name, desc, price }, i) => (
                    <div
                      key={name}
                      className={`flex items-start gap-3 py-4 ${
                        i < items.length - 1 ? "border-b border-charcoal-200" : ""
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-heading font-bold text-charcoal-800 text-xl uppercase tracking-wide">
                            {name}
                          </span>
                          <span className="flex-1 border-b border-dotted border-charcoal-300 mb-0.5" />
                          <span className="font-heading font-bold text-red-500 text-xl shrink-0">
                            {price}
                          </span>
                        </div>
                        {desc && (
                          <p className="font-sans text-charcoal-500 text-sm mt-1 leading-snug">
                            {desc}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {note && (
                  <p className="font-sans text-charcoal-400 text-xs mt-4 italic">
                    * {note}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Bottom call strip */}
          <div className="mt-16 border-t-2 border-charcoal-200 pt-10 text-center">
            <p className="font-heading font-bold text-charcoal-500 text-xs uppercase tracking-[0.25em] mb-2">
              Questions? Ready to order?
            </p>
            <a
              href="tel:+17406223157"
              className="font-heading font-bold text-charcoal-800 text-4xl uppercase hover:text-red-500 transition-colors"
            >
              (740) 622-3157
            </a>
            <p className="font-retro italic text-charcoal-400 text-base mt-3">
              Thank you, Coshocton!
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <Checkered />
      <section className="py-12 bg-red-500">
        <div className="page-container text-center">
          <h2 className="font-heading font-bold text-white text-4xl uppercase mb-4">
            Ready to Order?
          </h2>
          <a
            href="tel:+17406223157"
            className="inline-flex items-center gap-2 bg-white text-red-500 px-10 py-4 font-heading font-bold text-lg uppercase tracking-wider hover:bg-cream-200 transition-colors"
          >
            <Phone size={18} />
            (740) 622-3157
          </a>
        </div>
      </section>
    </>
  );
}
