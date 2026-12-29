import CustomQuoteBuilder from "@/components/CustomQuoteBuilder";
import InnerPage from "@/components/lights/InnerPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/custom-quote",
  "Custom Package | Digi Growth Engine",
  "Pick your platforms and posts, and get a price.",
);

export default function CustomQuotePage() {
  return (
    <InnerPage after="bg-[#2b0716]">
      <section data-dark="" className="pt bg-[#2b0716] grid gap-12 px-5 pt-36 pb-20 text-white md:px-12 md:pt-48 md:pb-32 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <h1 className="lg:text-[6.2vw]!">Build a Custom Package</h1>
          <p className="mt-7 max-w-sm text-pretty text-lg leading-relaxed text-white/85 md:mt-9 md:text-xl">Pick what you need and we’ll send a price. Plans start at $999 a month.</p>
        </div>
        <CustomQuoteBuilder />
      </section>
    </InnerPage>
  );
}
