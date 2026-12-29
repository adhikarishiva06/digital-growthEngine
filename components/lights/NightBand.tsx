/* eslint-disable @next/next/no-img-element */

// A real quote only, approved by the client. While this is empty the local preview shows a sample and the live site shows nothing here.
const review: { quote: string; name: string; business: string } | null = null;
const sample = { quote: "Client quote goes here. Two or three lines about what changed for their business.", name: "Client name", business: "Business name" };

export default function NightBand() {
  const shown = review ?? (process.env.NODE_ENV === "production" ? null : sample);
  if (!shown) return null;

  return (
    <section data-dark="" aria-label="What a client says" className="nb relative isolate mb-24 flex min-h-[80svh] flex-col justify-end overflow-hidden bg-[#2b0716] px-5 pt-36 pb-20 text-white md:px-12 md:mb-32 md:pb-24">
      <img src="/images/home/night-glow.webp" alt="" loading="lazy" className="nb-photo absolute inset-0 -z-10 h-full w-full object-cover" />
      <figure className="max-w-3xl">
        {shown === sample && <p className="mb-6 inline-block rounded-full border border-dashed border-white px-4 py-1 text-sm font-semibold">Sample, not a real review</p>}
        <blockquote className="font-display text-[2.2rem] leading-[1.08] md:text-6xl">“{shown.quote}”</blockquote>
        <figcaption className="mt-7 text-white/85">{shown.name}, {shown.business}</figcaption>
      </figure>
    </section>
  );
}
