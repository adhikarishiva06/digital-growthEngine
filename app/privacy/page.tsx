import InnerPage from "@/components/lights/InnerPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy | Digi Growth Engine",
  "What Digi Growth Engine does with the details you send us.",
);

const sections = [
  ["What we collect", "What you type into our forms: your name, email, phone number and details about your business."],
  ["What we use it for", "To look at your public pages, prepare your audit or quote and reply to you. We don’t sell it."],
  ["Where it goes", "Forms on this site are delivered to our inbox by FormSubmit. Requests from our 3 free fixes page are stored in HubSpot."],
  ["How we count visits", "We use Cloudflare Web Analytics to see how many people visit and which pages they open. It doesn’t use cookies."],
  ["How to have it deleted", "Email hello@digigrowthengine.com and we’ll remove your details."],
];

export default function PrivacyPage() {
  return (
    <InnerPage>
      <section data-dark="" className="pt pt-glow px-5 pt-36 pb-14 text-white md:px-12 md:pt-48 md:pb-20"><h1>Privacy</h1></section>
      <div className="bg-[#faf7f4] px-5 py-16 md:px-12 md:py-28">
        <dl className="border-t border-slate-300">
          {sections.map(([title, text]) => (
            <div key={title} className="grid gap-3 border-b border-slate-300 py-7 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <dt className="font-sub text-2xl text-slate-900">{title}</dt>
              <dd className="max-w-2xl text-lg leading-relaxed text-slate-600">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </InnerPage>
  );
}
