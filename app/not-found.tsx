import type { Metadata } from "next";
import Link from "next/link";
import InnerPage from "@/components/lights/InnerPage";

export const metadata: Metadata = { title: "Page Not Found | Digi Growth Engine", robots: { index: false } };

export default function NotFound() {
  return (
    <InnerPage after="bg-[#2b0716]">
      <section data-dark="" className="pt bg-[#2b0716] px-5 pt-36 pb-20 text-white md:px-12 md:pt-48 md:pb-32">
        <h1>We Can’t Find That Page.</h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-white/85 md:mt-9 md:text-xl">The link may be old or have a typo in it.</p>
        <Link href="/" className="cp-btn is-light mt-9">Go to the Homepage</Link>
      </section>
    </InnerPage>
  );
}
