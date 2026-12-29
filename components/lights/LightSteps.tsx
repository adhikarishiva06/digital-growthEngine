"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

export type Step = { title: string; text: string; when?: string };

// Steps joined by a wire. Each lamp comes on as you scroll past it.
export default function LightSteps({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 88%", "end 62%"] });
  useMotionValueEvent(scrollYProgress, "change", (at) => setOn(Math.round(Math.min(1, Math.max(0, at)) * steps.length)));

  return (
    <ol ref={list} className="lt grid lg:auto-cols-fr lg:grid-flow-col lg:gap-x-8">
      {steps.map(({ title, text, when }, i) => (
        <li key={title} data-on={i < on}>
          {when && <p className="mb-2 text-white/75">{when}</p>}
          <h3 className="font-sub text-[1.6rem] xl:text-[1.8rem]">{title}</h3>
          <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-white/85">{text}</p>
        </li>
      ))}
    </ol>
  );
}
