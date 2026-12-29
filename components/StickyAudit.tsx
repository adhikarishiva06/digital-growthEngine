"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

// Phones only: the main button stays within reach from the opening down to the price.
// From there the quote button and then the audit form take over.
export default function StickyAudit() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const price = document.getElementById("pricing-builder");
    const check = () => setShow(window.scrollY > window.innerHeight * 0.8 && !!price && price.getBoundingClientRect().top > window.innerHeight * 0.5);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <div inert={!show} className={`sticky-audit fixed inset-x-9 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 transition-[translate,opacity] duration-300 lg:hidden ${show ? "" : "translate-y-[200%] opacity-0"}`}>
      <a href="#contact" className="flex items-center justify-center gap-2 rounded-full bg-purple-600 px-8 py-4 text-lg font-medium text-white shadow-lg shadow-purple-900/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600">
        Get a Free Audit <ArrowRight className="h-5 w-5" />
      </a>
    </div>
  );
}
