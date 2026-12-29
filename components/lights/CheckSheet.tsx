/* eslint-disable @next/next/no-img-element */
"use client";

import { useBusinessName } from "@/lib/businessName";

const looks = [["Google", "Hours, photos and reviews"], ["Instagram", "Bio, links and recent posts"], ["ChatGPT", "What it says about you"]];

// What the free audit looks like when it arrives, with the visitor's own name lit up on the cover.
export default function CheckSheet() {
  const name = useBusinessName().trim() || "Your Name Here";
  return (
    <figure role="img" aria-label={`A sample cover page for the Lights On Check, with “${name}” lit up on the shop sign.`} className="overflow-hidden bg-white shadow-[0_24px_60px_-24px_#2b071666]">
      <div className="relative aspect-[16/8]">
        <img src="/images/home/corner-on-m.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_13.2%]" />
        <svg viewBox="0 0 900 450" className="screen-sign absolute inset-0 h-full w-full" aria-hidden="true"><text x={339} y={148} textAnchor="middle" fontSize={Math.min(60, 620 / (name.length * 0.5))}>{name}</text></svg>
      </div>
      <div className="grid gap-6 p-5 text-slate-900 sm:grid-cols-[1.15fr_1fr] sm:p-7">
        <div>
          <p className="font-sub text-xl">What people see</p>
          <ul className="mt-3 space-y-2">{looks.map(([place, what]) => <li key={place} className="leading-snug"><b>{place}</b> <span className="block text-slate-600">{what}</span></li>)}</ul>
        </div>
        <div>
          <p className="font-sub text-xl">3 things to fix</p>
          <ol className="mt-4 space-y-5">{[92, 78, 86].map((w, i) => <li key={w} className="flex items-center gap-3"><span className="font-sub text-lg text-purple-600">{i + 1}</span><span className="h-2 rounded-full bg-[#ead9d5]" style={{ width: `${w}%` }} /></li>)}</ol>
        </div>
      </div>
    </figure>
  );
}
