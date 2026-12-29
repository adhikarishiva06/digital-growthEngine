/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useState } from "react";
import LeadCaptureModal from "./LeadCaptureModal";
import { useBusinessName } from "@/lib/businessName";

// Short on purpose. The full list goes in the reply people get when they ask for a quote.
const included = ["3 posts a week: 1 Reel, 1 carousel, 1 photo or graphic", "Comment and message replies", "Google posts and review replies", "Monthly report and call"];

// The picture shows a camera filming the shop from the opening.
// A name typed in the opening also shows on the shop inside both screens. The overlay is cropped the same way as the photo.
const screens = [{ x: 271, y: 137, size: 17, width: 165 }, { x: 243, y: 801, size: 9, width: 100 }];

function FilmingYourShop() {
  const name = useBusinessName().trim();
  return (
    <div aria-hidden="true" className="pm-photo relative aspect-[10/9] overflow-hidden md:aspect-auto">
      <img src="/images/home/price.webp" alt="" width={796} height={1240} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      {name && (
        <svg viewBox="0 0 796 1240" preserveAspectRatio="xMidYMin slice" className="screen-sign absolute inset-0 h-full w-full">
          {screens.map(({ x, y, size, width }) => (
            <text key={y} x={x} y={y} textAnchor="middle" fontSize={Math.min(size, width / (name.length * 0.55))}>{name}</text>
          ))}
        </svg>
      )}
    </div>
  );
}

export default function PricingBuilder() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const close = useCallback(() => setIsModalOpen(false), []);

  return (
    <section id="pricing-builder" data-dark="" className="mb-20 grid bg-[#2b0716] text-white md:mb-32 md:min-h-[40rem] md:grid-cols-2 lg:min-h-svh">
      <FilmingYourShop />
      <div className="flex flex-col justify-center px-5 pt-12 pb-16 md:px-10 md:py-20 lg:px-[6vw]">
        <h2 className="text-balance">Plans Start at $999 a Month</h2>
        <ul className="mt-8 grid gap-3 text-lg text-white/90 md:mt-10 md:text-xl">{included.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="mt-8 max-w-md text-pretty leading-relaxed text-white/90 md:mt-10">We start with a 3-month contract, because marketing takes time to show. You pay monthly, and you can leave early if we don’t do what’s in your plan. Otherwise, all 3 months are due. After that, your plan keeps going each month. To stop, just give us 30 days’ notice.</p>
        <button onClick={() => setIsModalOpen(true)} className="cp-btn is-light mt-8 cursor-pointer self-start">Request a Quote</button>
        <p className="mt-5 max-w-md text-pretty leading-relaxed text-white/75">A quote is for when you’re ready to start. If you’re not sure yet, <a href="#contact" className="font-semibold text-white underline underline-offset-4">get the free audit first</a>.</p>
      </div>

      <LeadCaptureModal isOpen={isModalOpen} onClose={close} interest="Plan from $999" />
    </section>
  );
}
