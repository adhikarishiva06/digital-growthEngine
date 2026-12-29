import { Plus } from "lucide-react";

const faqs = [
  ["I need calls, not followers. Can you help?", "Yes. We can run Facebook and Instagram ads with a call button, shown to people in the area you serve. We also keep your Google profile current, so anyone who finds you there can call in one tap.\nAds are in our bigger plan, so ask us for a quote. The ad budget is separate: you set it and pay Meta directly. We can’t promise a number of calls, but your monthly report shows how many people tapped to call."],
  ["Who takes the photos and videos?", "You send us photos and clips from your phone, and we edit them. If you’d rather not film, we’ll come to you. That’s extra, and we tell you the price first."],
  ["Do I see posts before they go up?", "Yes, every one. If you’re busy and don’t get to it, that post waits until you’ve looked."],
  ["Is there a contract?", "Yes, for the first 3 months. They start the day your first post goes up, so setup doesn’t count. You pay monthly, and you can leave early if we don’t do what’s in your plan. If you leave early for any other reason, the rest of the 3 months is still due.\nAfter that, your plan keeps going each month. To stop, just give us 30 days’ notice. If you want to stop right at 3 months, tell us 30 days before."],
  ["How soon will I see results?", "We can’t give you a date, because it depends on where you’re starting. We pick one goal with you for the first 90 days. That could be more calls or bookings, more followers, or more likes and comments.\nSetup takes about 2 weeks, then your first posts go up. In month 2 we do more of what people responded to and drop the rest. At the end of month 3 we hold your numbers up against the goal. You also get a report every month, and we go over it with you on a call."],
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-white pb-16 md:pb-36">
      <div className="px-5 md:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="text-balance text-slate-900 lg:sticky lg:top-32 lg:self-start">Questions Owners Ask</h2>
          <div className="border-t border-slate-300">
            {faqs.map(([question, answer]) => (
              <details key={question} className="faq-item group border-b border-slate-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-sub text-xl leading-snug text-slate-900 transition-colors hover:text-purple-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 md:py-6 md:text-[1.35rem] [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus aria-hidden="true" strokeWidth={1.5} className="h-6 w-6 shrink-0 text-purple-600 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <div className="max-w-2xl space-y-4 pb-7 pr-8 text-lg leading-relaxed text-slate-600">{answer.split("\n").map((part) => <p key={part}>{part}</p>)}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
