"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { setBusinessName, useBusinessName } from "@/lib/businessName";

// Scroll distances in screen heights: the switch settles, then flips and lights the shop. After that the page scrolls on as usual.
const SETTLED = 0.7, LIT = 0.95;
const answer = [["Now", "they", "know", "you’re", "open."], ["Here’s", "what", "we’d", "do", "for", "you."]];
// How much of the thread is already drawn when the page opens.
const FIRST = 0.36;
const between = (at: number, from: number, to: number) => Math.min(1, Math.max(0, (at - from) / (to - from)));

// "first" is the shop by day with two people checking a map; the other layers are the same shop at night with the two of them seated.
// An illustration, not a client. Never call it one.
function Shop({ layer }: { layer: string }) {
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={`/images/home/corner-${layer}-m.webp`} />
      <img src={`/images/home/corner-${layer}.webp`} alt="" className={`hero-${layer}`} fetchPriority={layer === "first" ? "high" : "low"} />
    </picture>
  );
}

export default function Opening() {
  const track = useRef<HTMLElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const sign = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLHeadingElement>(null);
  const [act, setAct] = useState(1);
  const [read, setRead] = useState(0);
  const [thread, setThread] = useState<{ w: number; h: number; d: string[] }>({ w: 1, h: 1, d: ["", ""] });
  const [timesLit, setTimesLit] = useState(0);
  const name = useBusinessName().trim();
  const still = useReducedMotion();

  const { scrollY } = useScroll();
  const screens = useMotionValue(0);
  const smooth = useSpring(screens, { stiffness: 110, damping: 26, mass: 0.6 });
  const intro = useMotionValue(0);
  const drawn = useTransform(() => intro.get() * FIRST + between(smooth.get(), 0, SETTLED - 0.04) * (1 - FIRST));
  const drawnLate = useTransform(drawn, (v) => v ** 1.12);
  const soft = useTransform(smooth, (v) => between(v, 0.1, 0.75));
  const zoom = useTransform(smooth, (v) => 1 + between(v, 0, SETTLED) * 0.22);

  useEffect(() => {
    if (still) { intro.set(1); return; }
    const run = animate(intro, 1, { duration: 1.9, delay: 0.25, ease: [0.5, 0, 0.2, 1] });
    return () => run.stop();
  }, [intro, still]);

  useMotionValueEvent(scrollY, "change", (y) => {
    const at = y / window.innerHeight;
    screens.set(at);
    setAct(at < SETTLED - 0.12 ? 1 : at < LIT ? 2 : 3);
  });

  // The words fill in one by one while they rise.
  const { scrollYProgress: rising } = useScroll({ target: words, offset: ["start 88%", "end 55%"] });
  useMotionValueEvent(rising, "change", (at) => setRead(Math.ceil(at * answer.flat().length)));

  // The thread is measured so it always lands on the dot that becomes the switch.
  useEffect(() => {
    const measure = () => {
      if (!track.current || !knob.current) return;
      const w = track.current.clientWidth, h = window.innerHeight, wide = w > h;
      const pill = knob.current.parentElement!, lane = pill.closest<HTMLElement>(".op-lane")!;
      const x = pill.getBoundingClientRect().left + 16, y = lane.offsetTop + 16;
      const line = (s: number) => wide
        ? `M${0.79 * w + s} -10C${0.52 * w + s} ${0.1 * h} ${0.24 * w - s} ${0.4 * h} ${0.31 * w - s} ${0.66 * h + s}S${0.66 * w} ${0.98 * h + s} ${0.8 * w - s} ${0.7 * h}S${0.6 * w + s} ${0.2 * h + s} ${0.47 * w + s} ${0.62 * h}S${x - 0.03 * w + s} ${y - 0.1 * h} ${x} ${y}`
        : `M${0.95 * w + s} -10C${0.4 * w + s} ${0.08 * h} ${-0.1 * w - s} ${0.36 * h} ${0.16 * w - s} ${0.6 * h + s}S${1.02 * w - s} ${0.8 * h + s} ${0.86 * w - s} ${0.52 * h}S${0.3 * w + s} ${0.5 * h + s} ${0.34 * w + s} ${0.82 * h}S${x - 0.02 * w} ${y - 0.12 * h} ${x} ${y}`;
      setThread({ w, h: y + 4, d: [line(0), line(Math.min(18, w * 0.02))] });
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(track.current!);
    return () => watch.disconnect();
  }, []);

  // Long names shrink until they fit the sign.
  useLayoutEffect(() => {
    const el = sign.current;
    if (!el) return;
    el.style.fontSize = "";
    const fit = (el.parentElement!.clientWidth * 0.97) / el.offsetWidth;
    if (fit < 1) el.style.fontSize = `${9.4 * fit}cqw`;
  }, [name, timesLit]);

  const relight = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
    // An iPhone pushes the page up to make room for the keyboard, which hides the sign. Go back to it first, then light it.
    const light = () => setTimesLit((n) => n + 1);
    if (!track.current || !sign.current || sign.current.getBoundingClientRect().top > 72) return light();
    setTimeout(() => {
      const el = track.current;
      if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight - window.innerHeight * 1.02, behavior: still ? "auto" : "smooth" });
      setTimeout(light, still ? 0 : 600);
    }, 250);
  };

  const lit = act >= 3;
  return (
    <>
    <section ref={track} data-act={act} data-dark="" className={`op relative text-white ${lit ? "is-lit" : ""}`}>
      {/* The street stays put behind everything, melts into a soft blur, then comes back into focus with its lights on. */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="op-stage sticky top-0 h-svh overflow-hidden">
          <motion.div style={{ scale: lit ? undefined : zoom }} className="op-street absolute inset-0">
            <div className="hero-scene"><Shop layer="off" /><Shop layer="lamps" /><Shop layer="trees" /><Shop layer="on" /><Shop layer="first" /></div>
            <div className="hero-shade absolute inset-0" />
            <div className="hero-scene">
              <p className="hero-sign"><span key={timesLit} ref={sign} className={timesLit ? "relit" : ""}>{name || "Your Name Here"}</span></p>
              <svg viewBox="0 0 48 60" className="hero-pin">
                <path d="M24 59C19 46 4 38 4 22a20 20 0 1 1 40 0c0 16-15 24-20 37Z" fill="#fff" /><circle cx="24" cy="22" r="8" fill="#800020" />
              </svg>
              <svg viewBox="0 0 64 56" className="hero-heart">
                <path d="M14 2h36a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H39l-7 10-7-10H14A12 12 0 0 1 2 32V14A12 12 0 0 1 14 2Z" fill="#fff" />
                <path d="M32 35S19 27.5 19 19.3c0-4.1 3-6.8 6.5-6.8 2.7 0 5.1 1.5 6.5 4 1.4-2.5 3.8-4 6.5-4 3.5 0 6.5 2.7 6.5 6.8C45 27.5 32 35 32 35Z" fill="#800020" />
              </svg>
            </div>
          </motion.div>
          <motion.div style={{ opacity: soft }} className="op-soft absolute inset-0"><Shop layer="soft" /></motion.div>
        </div>
      </div>

      <svg aria-hidden="true" width={thread.w} height={thread.h} fill="none" strokeLinecap="round" className="op-thread absolute top-0 left-0">
        <motion.path d={thread.d[1]} style={{ pathLength: drawnLate }} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
        <motion.path d={thread.d[0]} style={{ pathLength: drawn }} stroke="#fff" strokeWidth="2" />
      </svg>

      {/* 1. The name. It scrolls away on its own and blurs under the menu. */}
      <div className="op-hero relative flex h-svh flex-col justify-end gap-9 px-5 pb-8 md:px-12 md:pb-14 lg:flex-row lg:items-end lg:pb-[5svh] lg:justify-between lg:gap-10">
        <h1 className="op-name">
          {["Digi", "Growth", "Engine"].map((word, i) => <span key={word} className="block"><span className="hero-word" style={{ "--i": i * 2 } as CSSProperties}>{word}</span>{" "}</span>)}
        </h1>
        <div className="max-w-[30rem]">
          <p className="text-lg leading-relaxed text-white/90">We run the social media, Google profile and ads for local businesses in the Chicago area.</p>
          <a href="#contact" className="cp-btn is-light mt-5">Get a Free Audit</a>
        </div>
      </div>

      {/* 2. The dot lands, becomes a switch and flips by itself. It leaves once the shop is lit. */}
      <div className="op-lane absolute inset-x-0 top-[100svh] h-[140svh]">
        <div className="op-row sticky top-[30svh] px-5 text-center">
          <div className="op-toggle flex h-8 items-center justify-center gap-4">
            <span className="flex items-center gap-4"><span className="op-label text-sm font-semibold">Lights</span><span className="op-pill"><span ref={knob} className="op-knob" /></span></span>
          </div>
          <div className="relative mx-auto mt-8 max-w-4xl">
            <div inert={act > 2} className="op-ask">
              <h2 className="cp-sans">You’re open.<br />Does anyone nearby know?</h2>
              <p className="mt-6 text-lg text-white/85">People look you up before they walk in.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. The shop, lit */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-0">
        <div inert={!lit} className="op-copy sticky top-0 flex h-svh flex-col justify-end px-5 pb-28 md:px-12 md:pb-14">
          <p className="op-line">{["Be the place", "people nearby", "pick first."].map((l) => <span key={l} className="block whitespace-nowrap">{l} </span>)}</p>
          <form onSubmit={relight} className="mt-6 md:mt-8 md:w-96">
            <label htmlFor="sign-name" className="mb-2 block text-lg text-white/90">Put your name on the sign</label>
            <div className="flex items-center border-b border-white/70 focus-within:border-[#f9cdd0]">
              <input id="sign-name" onChange={(e) => setBusinessName(e.target.value)} maxLength={28} autoComplete="organization" enterKeyHint="done" placeholder="Your business name" className="w-full min-w-0 bg-transparent py-3 text-lg text-white outline-none placeholder:text-white/70" />
              <button type="submit" aria-label="Light up the sign" className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f9cdd0] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"><Lightbulb className="h-5 w-5" /></button>
            </div>
          </form>
        </div>
      </div>
    </section>

    {/* 4. Right below the shop: the next line, on an ombre that finishes behind the service cards (they are pulled up over it) */}
    <div className="op-ombre relative -mt-[12svh] px-5 pt-[24svh] pb-[46svh] text-center">
      <div data-dark="" aria-hidden="true" className="absolute inset-x-0 top-0 h-[60%]" />
      <h2 ref={words} className="cp-sans relative">
        {answer.map((line, l) => (
          <span key={l} className="block text-balance">{line.map((word, i) => <span key={word} data-read={(l ? answer[0].length : 0) + i < read}>{word} </span>)}</span>
        ))}
      </h2>
      <p className="relative mt-6 text-lg text-white/90">Social media and your Google profile come with every plan. Ads and AI SEO are in our bigger plan, and email is an extra.</p>
    </div>
    </>
  );
}
