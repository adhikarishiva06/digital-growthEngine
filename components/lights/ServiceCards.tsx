/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

const services = [
  ["svc-social", "Social Media", "We handle your posts, videos and comments."],
  ["svc-google", "Local SEO", "We keep your Google profile up to date."],
  ["svc-ai", "AI SEO", "We check what AI tools say about you, then correct your info online."],
  ["svc-ads", "Paid Ads", "Facebook and Instagram ads made to get calls, bookings and visits."],
  ["svc-email", "Email Marketing", "We give your past customers a reason to come back."],
];

// The heading for these cards sits under the switch in Opening.tsx.
export default function ServiceCards() {
  return (
    <section id="services" aria-label="What we do" className="relative -mt-[32svh] px-5 md:px-12">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
        {services.map(([picture, title, line]) => (
          <li key={title} className="sc relative isolate flex h-72 flex-col justify-between overflow-hidden p-5 text-white first:col-span-2 lg:h-[35rem] lg:p-6 lg:first:col-span-1">
            <img src={`/images/home/${picture}.webp`} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <h3 className="font-sub text-[1.35rem] lg:text-[1.7rem]">{title}</h3>
            <p className="leading-snug lg:mb-24">{line}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center md:mt-14"><Link href="/services" className="cp-btn">See What’s Included</Link></div>
    </section>
  );
}
