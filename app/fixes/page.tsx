import CheckSheet from "@/components/lights/CheckSheet";
import InnerPage from "@/components/lights/InnerPage";
import { pageMetadata } from "@/lib/site";
import FixesForm from "./FixesForm";

// The QR code on the business card opens this page, so its address must never change.
// It's the homepage's free audit section on its own page. The card promises 3 free fixes, so those words stay here.
export const metadata = pageMetadata(
  "/fixes",
  "Free Audit and 3 Free Fixes | Digi Growth Engine",
  "We look your business up on Google, Instagram and ChatGPT and send you one page with 3 things to fix. Free, within 2 business days.",
);

export default function FixesPage() {
  return (
    <InnerPage>
      <section className="bg-[#faf7f4] px-5 pt-28 pb-16 md:px-12 md:pt-44 md:pb-32">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
          <div>
            <h1 className="text-slate-900" style={{ fontSize: "clamp(2.6rem, 4.6vw, 4.2rem)" }}>The Lights On Check</h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-700 md:text-xl">This is our free audit. We look you up the way a stranger nearby would, on Google, Instagram and ChatGPT. Within 2 business days you get one page with what they see and 3 things to fix. It’s yours to keep, whether you hire us or not.</p>
          </div>
          <div className="self-start rounded-xl bg-white p-6 text-slate-900 sm:p-10 md:p-12 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="mb-7 font-sub! text-[1.75rem]! md:text-3xl!">Get Your 3 Free Fixes</h2>
            <FixesForm />
          </div>
          <div className="lg:col-start-1 lg:row-start-2"><CheckSheet /></div>
        </div>
      </section>
    </InnerPage>
  );
}
