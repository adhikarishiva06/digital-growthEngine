/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Reel from "../Reel";

const Post = ({ src, alt }: { src: string; alt: string }) => (
  <Link href="/work" className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600">
    <img src={`/images/work/${src}.jpg`} alt={alt} width={864} height={1080} loading="lazy" className="w-full transition-transform duration-700 hover:scale-[1.03]" />
  </Link>
);

// Only the work itself. Who it was for, the story and the numbers are one click away on /work.
export default function WorkWall() {
  const box = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section ref={box} id="work" className="grid gap-12 bg-white px-5 pt-24 pb-24 md:px-12 md:pt-40 md:pb-40 lg:grid-cols-[1fr_2.7fr] lg:gap-14">
      <div className="self-start lg:sticky lg:top-40">
        <h2 className="text-slate-900">Our Work</h2>
        <p className="mt-5 max-w-xs text-pretty text-lg leading-relaxed text-slate-600">Posts and Reels we made. Tap any one to see the story behind it.</p>
        <Link href="/work" className="cp-btn mt-8">See Our Work</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <div className="space-y-3 md:space-y-4">
          <Reel href="/work" src="/images/work/naan-reel.mp4" poster="/images/work/naan-reel.jpg" label="how naan is made" />
          <Post src="who-are-you" alt="Post: Who are you at this table? A shared dinner with a funny label on each dish." />
        </div>
        <motion.div style={{ y }} className="space-y-3 max-md:transform-none! md:space-y-4">
          <Post src="mix-or-layers" alt="Post: Do you mix your chaat, or go layer by layer?" />
          <Reel href="/work" src="/images/work/dinner-reel.mp4" poster="/images/work/dinner-reel.jpg" label="screenshot to pick your dinner" />
        </motion.div>
        <div className="hidden space-y-4 md:block">
          <Reel href="/work" src="/images/work/khana-reel.mp4" poster="/images/work/khana-reel.jpg" label="Have you eaten?" />
          <Post src="one-order-all-winter" alt="Post: One order. All winter. A bowl of momos." />
        </div>
      </div>
    </section>
  );
}
