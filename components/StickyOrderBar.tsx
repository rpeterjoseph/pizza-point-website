"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, BookOpen } from "lucide-react";

export default function StickyOrderBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex h-14 shadow-2xl">
      <a
        href="tel:+17406223157"
        className="flex-1 bg-charcoal-900 flex items-center justify-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-white"
      >
        <Phone size={15} />
        Call Us
      </a>
      <Link
        href="/menu"
        className="flex-1 bg-red-500 flex items-center justify-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-white"
      >
        <BookOpen size={15} />
        View Menu
      </Link>
    </div>
  );
}
