import Link from "next/link";

export default function AuditBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-[#faf7f4] px-5 py-24 md:px-12 md:py-36">
      <h2 className="max-w-5xl text-slate-900 text-balance lg:text-[6.4vw]!">{title}</h2>
      <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-600 md:mt-8 md:text-xl">{text}</p>
      <Link href="/#contact" className="cp-btn mt-9">Get a Free Audit</Link>
    </section>
  );
}
