"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// fullName: inside pages open with the full name, because new visitors don’t know what DGE means yet. Once they scroll it becomes the DGE mark.
// overPhoto: stays on screen while you scroll, with white letters over any section marked data-dark and dark ones over the rest.
// A white card inside a dark section is marked data-card: the menu gets a dark shade behind it there.
export default function Navbar({ overPhoto = false, fullName = false }: { overPhoto?: boolean; fullName?: boolean }) {
  const pages = [["/work", "Our Work"], ["/services", "Services"], ["/#pricing-builder", "Pricing"]];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [overCard, setOverCard] = useState(false);
  // On phones the menu closes first, then the page moves. Doing both at once cancels the scroll.
  const goTo = useRef("");
  const leaveMenu = (href: string) => { goTo.current = href; setIsMobileMenuOpen(false); };

  useEffect(() => {
    if (!overPhoto) return;
    const under = (what: string) => [...document.querySelectorAll(what)].some((el) => { const r = el.getBoundingClientRect(); return r.top < 40 && r.bottom > 40; });
    const check = () => { setScrolled(!under("[data-dark]")); setAtTop(window.scrollY < 60); setOverCard(under("[data-card]")); };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [overPhoto]);

  const clear = overPhoto && !scrolled && !isMobileMenuOpen;

  return (
    <nav data-shade={clear && overCard} data-veil={clear && !atTop} className={`${overPhoto ? "fixed" : "absolute"} top-0 w-full z-50 border-b transition-colors duration-300 ${clear ? "border-transparent" : "border-slate-100 bg-white/80 backdrop-blur-md"}`}>
      <div className={`${overPhoto ? "px-5 md:px-12" : "container mx-auto px-4 md:px-6"} h-18 lg:h-20 flex items-center justify-between`}>
        <Link href="/" className="shrink-0">
          {/* The homepage opens with the full name in huge letters, so its menu only needs the DGE mark. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {overPhoto && !(fullName && atTop) ? <img src={`/brand/mark-header-${clear ? "light" : "dark"}.svg`} alt="Digi Growth Engine" width={936} height={528} className="h-10 w-auto lg:h-12" />
            // eslint-disable-next-line @next/next/no-img-element
            : <img src={`/brand/name-header${clear ? "-light" : ""}.svg`} alt="Digi Growth Engine" width={1130} height={144} className="h-auto w-[min(250px,calc(100vw-96px))] lg:w-[270px] xl:w-[300px]" />}
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden lg:flex items-center gap-8 xl:gap-10 whitespace-nowrap text-sm font-medium ${clear ? "nav-clear text-white" : "text-slate-600"}`}>
          {pages.map(([href, label]) => <a key={href} href={href} className="py-2 hover:text-purple-600 transition-colors">{label}</a>)}
          <button 
            onClick={() => {
              window.location.href = "/#contact";
            }}
            className={`px-5 py-2 rounded-full transition-colors font-semibold group flex items-center gap-1.5 ${clear ? "bg-white text-purple-800 hover:bg-purple-100" : "bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-600/20"}`}
          >
            Get a Free Audit
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`lg:hidden p-2 -mr-2 ${clear ? "text-white" : "text-slate-600"}`}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence onExitComplete={() => { if (goTo.current) window.location.href = goTo.current; goTo.current = ""; }}>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 space-y-4 text-lg font-medium text-slate-600">
              {pages.map(([href, label]) => <a key={href} href={href} className="px-2 py-1 hover:text-purple-600" onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); leaveMenu(href); }}>{label}</a>)}
              <button 
                onClick={() => leaveMenu("/#contact")}
                className="w-full bg-purple-600 text-white px-5 py-3 rounded-full hover:bg-purple-700 transition-colors font-semibold"
              >
                Get a Free Audit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
