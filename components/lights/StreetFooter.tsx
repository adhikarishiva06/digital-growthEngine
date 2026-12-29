"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

const links = [["/work", "Our Work"], ["/services", "Services"], ["/free", "Free Tools"], ["/privacy", "Privacy"]];

// Ribbons of light that roll like traffic on a long exposure, with small sparks floating above. Drawn by our own code.
function LightWaves() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const el = canvas.current!, c = el.getContext("2d")!;
    let w = 0, h = 0, frame = 0, seen = false;
    const sparks = Array.from({ length: 46 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.377) % 1, r: 0.8 + ((i * 7) % 5) * 0.45, s: 0.4 + ((i * 3) % 7) / 9 }));
    const ribbons = [
      { base: 0.5, amp: 0.055, len: 1.05, speed: 0.16, twist: 1.3, color: "240,160,176", light: 0.3 },
      { base: 0.6, amp: 0.075, len: 0.8, speed: -0.12, twist: 1.7, color: "201,84,116", light: 0.3 },
      { base: 0.72, amp: 0.06, len: 1.25, speed: 0.1, twist: 1.1, color: "255,222,226", light: 0.2 },
    ];
    const draw = (ms: number) => {
      const t = ms / 1000;
      c.clearRect(0, 0, w, h);
      const lines = w < 700 ? 16 : 26, gap = w < 700 ? 14 : 18;
      c.globalCompositeOperation = "lighter";
      for (const r of ribbons) for (let i = 0; i < lines; i++) {
        const k = i / lines;
        c.beginPath();
        for (let x = -gap; x <= w + gap; x += gap) {
          const u = (x / Math.max(w, 900)) * Math.PI * 2 * r.len;
          const y = h * (r.base + r.amp * Math.sin(u + t * r.speed * 3) + r.amp * 0.7 * k * Math.sin(u * 0.6 + r.twist + t * r.speed * 2) + k * 0.09);
          if (x < 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.strokeStyle = `rgba(${r.color},${(i ? r.light * (1 - k) ** 1.2 * 1.3 : r.light * 2.6).toFixed(3)})`;
        c.lineWidth = i ? 1 : 1.6;
        c.stroke();
      }
      for (const s of sparks) {
        const y = 0.08 + ((s.y - t * 0.012 * s.s + 10) % 1) * 0.62, x = s.x + Math.sin(t * 0.25 * s.s + s.y * 9) * 0.015;
        c.fillStyle = `rgba(255,205,212,${(0.35 + 0.35 * Math.sin(t * s.s * 1.4 + s.x * 20)).toFixed(3)})`;
        c.beginPath(); c.arc(x * w, y * h, s.r, 0, 7); c.fill();
      }
    };
    const loop = (ms: number) => { draw(ms); if (seen && !still) frame = requestAnimationFrame(loop); };
    const size = () => {
      const d = Math.min(devicePixelRatio, 1.5);
      w = el.clientWidth; h = el.clientHeight; el.width = w * d; el.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); draw(performance.now());
    };
    const resize = new ResizeObserver(size), view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(frame); if (seen) frame = requestAnimationFrame(loop); });
    resize.observe(el); view.observe(el);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); view.disconnect(); };
  }, [still]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

const name = ["Digi", "Growth", "Engine"];
const letters = name.join("").length;

// The page ends the way it starts: the big name, switched on letter by letter as you reach the bottom.
export default function StreetFooter({ after = "bg-[#faf7f4]" }: { after?: string }) {
  const box = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (at) => setOn(Math.round(Math.min(1, Math.max(0, (at - 0.5) / 0.45)) * letters)));

  return (
    <div className={after}>
    <footer ref={box} data-dark="" className="sf nb relative isolate overflow-hidden text-white">
      <div className="absolute inset-0 -z-10"><LightWaves /></div>
      <div className="flex min-h-[86svh] flex-col justify-between gap-16 px-5 pt-28 pb-10 md:px-12 md:pt-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          <p className="font-display text-[min(9.6vw,3rem)] leading-[1.04] whitespace-nowrap md:text-6xl lg:text-[4.2vw]">Leave a Light On<br />for New Customers.</p>
          <div className="grid gap-x-20 gap-y-8 text-lg sm:grid-cols-[auto_auto] sm:justify-start lg:gap-x-12 xl:gap-x-20">
            <ul className="grid content-start gap-y-3 max-sm:grid-cols-2">{links.map(([href, label]) => <li key={href}><Link href={href} className="underline-offset-4 hover:underline">{label}</Link></li>)}</ul>
            <p className="grid content-start gap-y-3"><a href="mailto:hello@digigrowthengine.com" className="underline-offset-4 hover:underline">hello@digigrowthengine.com</a><a href="tel:+18474960392" className="underline-offset-4 hover:underline">(847) 496-0392</a><span>Chicago area</span></p>
          </div>
        </div>
        <div>
          <p className="sf-name font-display">
            <span className="sr-only">Digi Growth Engine</span>
            {name.map((word, w) => (
              <span key={word} aria-hidden="true">{[...word].map((letter, i) => <i key={i} data-on={name.slice(0, w).join("").length + i < on}>{letter}</i>)}</span>
            ))}
          </p>
          <p className="mt-6 text-white/85">© Digi Growth Engine</p>
        </div>
      </div>
    </footer>
    </div>
  );
}
