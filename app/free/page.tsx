import AuditBand from "@/components/AuditBand";
import IdeaMachine from "@/components/IdeaMachine";
import PageCheck from "@/components/PageCheck";
import InnerPage from "@/components/lights/InnerPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/free",
  "Free Marketing Tools for Local Businesses | Digi Growth Engine",
  "Score your Instagram and Google page in 10 questions, and get 30 post ideas for your local business. Free, with no sign-up.",
);

export default function FreePage() {
  return (
    <InnerPage>
      <section data-dark="" className="pt pt-glow grid gap-12 px-5 pt-36 pb-20 text-white md:px-12 md:pt-48 md:pb-32 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <h1>Take These. <span className="block">They’re Free.</span></h1>
          <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-white/85 md:mt-9 md:text-xl">No sign-up and no email needed. Score your page, then grab a post idea for this week.</p>
        </div>
        <PageCheck />
      </section>
      <IdeaMachine />
      <AuditBand title="Want a Person to Look?" text="That’s the free Lights On Check. We look you up on Google, Instagram and ChatGPT and send you 3 things to fix, within 2 business days." />
    </InnerPage>
  );
}
