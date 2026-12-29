/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Plus } from "lucide-react";
import AuditBand from "@/components/AuditBand";
import InnerPage from "@/components/lights/InnerPage";
import LightSteps, { type Step } from "@/components/lights/LightSteps";
import { serviceGroups } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/services",
  "Marketing Services for Local Businesses | Digi Growth Engine",
  "Social media, Reels, content shoots, Google profile, ads, email, websites and more for local businesses in the Chicago area.",
);

const ninetyDays: Step[] = [
  { when: "Setup, week 1", title: "One call", text: "We meet by video for 30 to 45 minutes, set up access without passwords, and agree on one goal." },
  { when: "Setup, week 2", title: "Your plan", text: "You get a 30-day plan to read. Nothing goes up until you say yes to it." },
  { when: "Month 1", title: "First posts", text: "Your 3 months start the day your first post goes up. Your bio and covers get their makeover, and you get your first report." },
  { when: "Month 2", title: "Keep or cut", text: "We do more of what people responded to and drop what they scrolled past." },
  { when: "Month 3", title: "Look back", text: "We hold the numbers up against the goal we set on that first call. Then we pick your next goal together." },
];

const pictures: Record<string, string> = { "every-plan": "svc-social", "ads-and-search": "svc-ads", extras: "svc-email" };

export default function ServicesPage() {
  return (
    <InnerPage>
      <section data-dark="" className="pt relative isolate overflow-hidden bg-[#2b0716] px-5 pt-36 text-white md:px-12 md:pt-48 lg:pb-32">
        <picture className="absolute inset-y-0 right-0 -z-10 hidden w-[62%] lg:block"><img src="/images/home/corner-on.webp" alt="" className="pt-shop h-full w-full object-cover object-[70%_60%]" /></picture>
        <h1 className="lg:max-w-[7.2em]">Marketing You Can Stop Doing Yourself.</h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-white/85 md:mt-9 md:text-xl">Four things come with every plan. The rest is there if you need it.</p>
        <nav aria-label="Service groups" className="mt-9 flex max-w-xl flex-wrap gap-3">
          {serviceGroups.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-full border border-white/45 px-5 py-2.5 font-semibold transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4">{g.title}</a>)}
        </nav>
        <img src="/images/home/corner-on-m.webp" alt="" className="pt-shop mt-6 -ml-5 aspect-[5/4] w-[calc(100%+2.5rem)] max-w-none object-cover object-[50%_38%] md:-ml-12 md:aspect-[2/1] md:w-[calc(100%+6rem)] lg:hidden" />
      </section>

      {serviceGroups.map((group, g) => (
        <section key={group.id} id={group.id} className={`grid gap-10 px-5 pt-20 md:px-12 md:pt-32 lg:grid-cols-[1fr_1.5fr] lg:gap-20 ${g === serviceGroups.length - 1 ? "pb-24 md:pb-36" : ""}`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-slate-900">{group.title}</h2>
            <p className="mt-4 max-w-sm text-pretty text-lg leading-relaxed text-slate-600">{group.text}</p>
            <img src={`/images/home/${pictures[group.id]}.webp`} alt="" loading="lazy" className="mt-8 aspect-[16/10] w-full object-cover lg:aspect-[5/4] lg:max-w-md" />
          </div>
          <div className="self-start border-t border-slate-300">
            {group.services.map(({ name, text, points, proof }, i) => (
              <details key={name} open={i === 0} className="faq-item group border-b border-slate-300">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-slate-900 transition-colors hover:text-purple-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 md:py-7 [&::-webkit-details-marker]:hidden">
                  <span role="heading" aria-level={3} className="flex-1 font-sub text-[1.45rem] md:text-[1.75rem]">{name}</span>
                  <Plus aria-hidden="true" strokeWidth={1.5} className="h-6 w-6 shrink-0 text-purple-600 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <div className="max-w-2xl pb-8 pr-8 text-lg leading-relaxed text-slate-600">
                  <p>{text}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-purple-600">{points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {proof && <p className="mt-6 border-l-2 border-purple-600 pl-5"><b className="text-slate-900">{proof}</b> <Link href="/work" className="font-semibold text-purple-600 underline underline-offset-4">See how</Link></p>}
                </div>
              </details>
            ))}
            {group.more && <p className="max-w-2xl pt-7 text-pretty text-lg leading-relaxed text-slate-600">{group.more}</p>}
          </div>
        </section>
      ))}

      <section data-dark="" className="bg-[#2b0716] px-5 py-24 text-white md:px-12 md:py-36">
        <h2>Your First 90 Days</h2>
        <div className="mt-12 md:mt-20"><LightSteps steps={ninetyDays} /></div>
      </section>

      <AuditBand title="Not Sure What You Need?" text="Start with the free Lights On Check. We look you up like a stranger nearby would and send you 3 things to fix, within 2 business days." />
    </InnerPage>
  );
}
