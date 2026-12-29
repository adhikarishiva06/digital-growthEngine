/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw } from "lucide-react";

// Real posts for The Clove. "Won" means more people reached without ads: Metricool, checked December 28, 2026.
// 508 vs 316 (both Dec 3) · 568 vs 319 (Nov 10, Nov 16) · 312 vs 194 (Dec 16, Dec 22).
const rounds = [
  {
    options: [
      { src: "/images/work/one-order-all-winter.jpg", alt: "Post: a bowl of momos with the words One order. All winter." },
      { src: "/images/work/buffet-flyer.jpg", alt: "Flyer: Friday lunch buffet, $20 per person, with the full menu." },
    ],
    winner: 1,
    result: "The flyer reached 61% more people, and both went up the same day.",
    why: "the momos are prettier, but the flyer has a day, a price and a menu, so people had something to send a friend. We still make flyers when there’s a date to share.",
  },
  {
    options: [
      { src: "/images/work/five-things.jpg", alt: "Post: 5 things nobody in town knows about this restaurant." },
      { src: "/images/work/night-at-the-clove.jpg", alt: "Post: A night at The Clove, with photos of the restaurant." },
    ],
    winner: 0,
    result: "“5 things nobody knows” reached 78% more people.",
    why: "one tells you what it is. The other makes you want to check if you knew.",
  },
  {
    options: [
      { src: "/images/work/khana-khanu-bhayo.jpg", alt: "Post: hands holding a bowl of curry with the words Khana khanu bhayo? Have you eaten?" },
      { src: "/images/work/mix-or-layers.jpg", alt: "Post: Do you mix your chaat, or go layer by layer?" },
    ],
    winner: 1,
    result: "For every 5 people who saw the bowl, 8 saw the chaat.",
    why: "if you eat chaat, you already have an answer to that question.",
  },
];

export default function PostGame() {
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = round === rounds.length;
  const current = rounds[Math.min(round, rounds.length - 1)];

  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (i === current.winner) setScore((s) => s + 1);
  };
  const next = () => { setPick(null); setRound((r) => r + 1); };
  const restart = () => { setPick(null); setRound(0); setScore(0); };

  return (
    <section id="game" data-dark="" className="bg-[#2b0716] px-5 py-24 text-white md:px-12 md:py-36">
      <div>
        <div>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h2>Which Post Won?</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                We made all of these for The Clove. Tap the one you think more people saw, then see if the numbers agree.
              </p>
              <div aria-live="polite" className="mt-8">
                {done ? (
                  <div>
                    <p className="font-display text-5xl">You got {score} of {rounds.length}.</p>
                    <p className="mt-3 text-lg leading-relaxed text-white/80">
                      A few posts can’t prove a rule. That’s why we look at the numbers every month and change the plan when our own favorites lose.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <Link href="/#contact" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-purple-600 hover:bg-purple-100">
                        Have us look at yours <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <button onClick={restart} className="inline-flex items-center gap-2 py-3 font-semibold underline-offset-4 hover:underline">
                        <RotateCcw className="h-4 w-4" /> Play again
                      </button>
                    </div>
                  </div>
                ) : pick === null ? (
                  <p className="font-semibold text-white/80">Round {round + 1} of {rounds.length}</p>
                ) : (
                  <div>
                    <p className="font-semibold text-white/80">{pick === current.winner ? "You got it." : "Nope, the other one."}</p>
                    <p className="mt-2 font-sub text-2xl text-balance md:text-3xl">{current.result}</p>
                    <p className="mt-3 text-lg leading-relaxed text-white/80"><b className="text-white">Our guess why:</b> {current.why}</p>
                    <button onClick={next} className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-purple-600 hover:bg-purple-100">
                      {round === rounds.length - 1 ? "See your score" : "Next round"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="order-first grid grid-cols-2 gap-3 md:gap-5 lg:order-none">
              {current.options.map((o, i) => {
                const shown = pick !== null || done;
                const won = shown && i === current.winner;
                return (
                  <button
                    key={o.src}
                    onClick={() => choose(i)}
                    disabled={shown}
                    aria-label={`Pick this one. ${o.alt}`}
                    className={`relative overflow-hidden outline-offset-4 transition duration-300 focus-visible:outline-2 focus-visible:outline-white motion-reduce:transition-none ${
                      won ? "ring-4 ring-white" : shown ? "opacity-40" : "cursor-pointer hover:-translate-y-1.5"
                    }`}
                  >
                    <img src={o.src} alt="" width={864} height={1080} className="block aspect-[4/5] w-full object-cover" />
                    {won && (
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-purple-600">
                        <Check className="h-4 w-4" /> Won
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
