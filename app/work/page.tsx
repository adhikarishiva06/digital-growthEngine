/* eslint-disable @next/next/no-img-element */
import AuditBand from "@/components/AuditBand";
import PostGame from "@/components/PostGame";
import Reel from "@/components/Reel";
import CountUp from "@/components/lights/CountUp";
import InnerPage from "@/components/lights/InnerPage";
import { cloveResults, cloveStory } from "@/lib/clove";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/work",
  "Our Work for The Clove | Digi Growth Engine",
  "Real posts, Reels and results from our work for The Clove, a restaurant in the Chicago area.",
);

const did = [
  ["Reels", "We cut them from footage shot in the restaurant’s own kitchen and dining room."],
  ["Posts people answer", "We’d rather ask “Who are you at this table?” than say “Come dine with us.”"],
  ["Emails", "Monthly news, win-back emails, and a “we miss you” that goes out on its own."],
  ["Google", "Event posts and photos, plus replies to reviews in the restaurant’s voice."],
  ["Local ads", "Small ones, aimed at people close enough to come in for dinner."],
];

const Post = ({ src, alt }: { src: string; alt: string }) => (
  <img src={`/images/work/${src}.jpg`} alt={alt} width={864} height={1080} loading="lazy" className="w-full" />
);

function Swipe({ src, alt, caption, first = false }: { src: string; alt: string; caption: string; first?: boolean }) {
  return (
    <figure>
      <div tabIndex={0} role="region" aria-label={`${caption} Scrolls sideways on small screens.`} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
        <img src={src} alt={alt} width={3600} height={900} loading={first ? "eager" : "lazy"} className="h-72 w-auto max-w-none md:h-auto md:w-full" />
      </div>
      <figcaption className="px-5 pt-4 md:px-12">{caption}</figcaption>
    </figure>
  );
}

export default function WorkPage() {
  return (
    <InnerPage>
      <section data-dark="" className="pt bg-[#2b0716] pt-36 pb-12 text-white md:pt-48 md:pb-16">
        <div className="px-5 md:px-12">
          <h1 className="md:text-[6.4vw]!">The Clove Has the Food. <span className="block">We Make You Hungry for It.</span></h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-white/85 md:mt-9 md:text-xl">The Clove is an Indian, Nepali and Indo-Chinese restaurant in the Chicago area. We run its posts, Reels, emails, ads and Google profile.</p>
        </div>
        <div className="mt-14 text-white/80 md:mt-20"><Swipe first src="/images/work/table-carousel.jpg" alt="Five carousel slides joined into one long dinner table." caption="One Instagram carousel, laid flat. Each swipe moves you down the table." /></div>
      </section>

      <dl className="grid gap-12 bg-[#faf7f4] px-5 py-20 md:px-12 md:py-32 lg:grid-cols-[1fr_0.8fr_1.9fr] lg:gap-8">
        {cloveResults.map((r) => (
          <div key={r.label} className="flex flex-col">
            <dt className="order-2 mt-4 text-lg font-semibold text-slate-900">{r.label}</dt>
            <dd className="cs-number order-1 whitespace-nowrap text-purple-600"><CountUp text={r.number} /></dd>
            <dd className="order-3 mt-1 max-w-sm text-slate-600">{r.note}</dd>
          </div>
        ))}
      </dl>

      <section className="px-5 py-24 md:px-12 md:py-36">
        <h2 className="text-slate-900">From Flyers to the Kitchen</h2>
        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-3 lg:gap-10">
          {cloveStory.map((part) => (
            <div key={part.title}>
              <h3 className="font-sub text-[1.45rem] text-purple-600 md:text-[1.75rem]">{part.title}</h3>
              <p className="mt-4 max-w-lg text-pretty text-lg leading-relaxed text-slate-600">{part.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-3xl leading-relaxed text-slate-600">
          <b className="text-slate-900">About the $89K:</b> Toast credits a sale to an email for 14 days after it goes out. Some of those guests might have come in anyway, so read it as sales linked to the emails, not all new money.
        </p>
      </section>

      <section className="px-5 pb-24 md:px-12 md:pb-36">
        <h2 className="mb-10 text-slate-900 md:mb-14">All of These Were Posted</h2>
        {/* Three columns, each one a mix of 9:16 Reels and 4:5 posts. */}
        <div className="flat grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          <div className="space-y-3 md:space-y-4">
            <Reel src="/images/work/naan-reel.mp4" poster="/images/work/naan-reel.jpg" label="how naan is made" />
            <Post src="mix-or-layers" alt="Post: Do you mix your chaat, or go layer by layer?" />
            <Post src="five-things" alt="Post: 5 things nobody in town knows about this restaurant." />
          </div>
          <div className="space-y-3 md:space-y-4">
            <Post src="who-are-you" alt="Post: Who are you at this table? A shared dinner with a funny label on each dish." />
            <Reel src="/images/work/dinner-reel.mp4" poster="/images/work/dinner-reel.jpg" label="screenshot to pick your dinner" />
            <Post src="buffet-flyer" alt="Flyer: Friday lunch buffet, $20 per person, with the full menu." />
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-3 md:col-span-1 md:block md:space-y-4">
            <Post src="order-like-a-regular" alt="Post: First time at The Clove? Order like a regular." />
            <Post src="one-order-all-winter" alt="Post: One order. All winter. A bowl of momos." />
            <div className="hidden md:block">
              <Reel src="/images/work/khana-reel.mp4" poster="/images/work/khana-reel.jpg" label="Khana khanu bhayo? Have you eaten?" />
            </div>
          </div>
        </div>
        <div className="-mx-5 mt-12 text-slate-600 md:-mx-12 md:mt-20"><Swipe src="/images/work/night-carousel.jpg" alt="Five carousel slides joined into one scrapbook of an evening at the restaurant." caption="A night at The Clove, from the sign outside to the last plate." /></div>
      </section>

      <section className="grid gap-10 px-5 pb-24 md:px-12 md:pb-36 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="text-slate-900 text-balance">What We Do Every Month</h2>
        <dl className="border-t border-slate-300">
          {did.map(([title, text]) => (
            <div key={title} className="grid gap-2 border-b border-slate-300 py-6 sm:grid-cols-[15rem_1fr] sm:gap-6">
              <dt className="font-sub text-xl text-slate-900 md:text-2xl">{title}</dt>
              <dd className="text-lg leading-relaxed text-slate-600">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PostGame />
      <AuditBand title="Want This for Your Place?" text="Start with the free Lights On Check. You get 3 things to fix within 2 business days, whether you hire us or not." />
    </InnerPage>
  );
}
