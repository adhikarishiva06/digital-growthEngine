"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Counts the last number in the text up to its real value. "400 to 2,739" starts from 400.
export default function CountUp({ text, className = "" }: { text: string; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const seen = useInView(el, { once: true, margin: "0px 0px -18% 0px" });
  const still = useReducedMotion();

  useEffect(() => {
    const node = el.current;
    const found = text.match(/\d[\d,]*/g);
    if (!node || !found || still) return;
    const last = found[found.length - 1];
    const spot = text.lastIndexOf(last);
    const value = (s: string) => Number(s.replace(/,/g, ""));
    const show = (n: number) => { node.textContent = text.slice(0, spot) + Math.round(n).toLocaleString("en-US") + text.slice(spot + last.length); };
    const from = found.length > 1 ? value(found[0]) : 0;
    if (!seen) { show(from); return; }
    const run = animate(from, value(last), { duration: 2, ease: [0.16, 0.8, 0.3, 1], onUpdate: show });
    return () => { run.stop(); node.textContent = text; };
  }, [seen, still, text]);

  return (
    <span className={`count-up ${seen ? "is-seen" : ""} ${className}`}>
      <span className="sr-only">{text}</span>
      <span ref={el} aria-hidden="true">{text}</span>
    </span>
  );
}
