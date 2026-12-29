"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

const questions = [
  { q: "Does your Instagram bio say what you sell and where you are?", title: "Rewrite your bio", fix: "Line one is what you sell. Line two is your town. Line three is how to book, order or visit. Skip the quote." },
  { q: "Have you posted anything in the last 7 days?", title: "Post one thing today", fix: "Take a photo of whatever is happening at work right now and say what it is in one sentence. It doesn’t need to be pretty." },
  { q: "Could a stranger tell what you do from your last 9 posts, without reading a word?", title: "Show the work", fix: "Put the thing you sell in your next three posts: being made, being used, or being handed to someone." },
  { q: "Are your hours on Google right, holidays included?", title: "Fix your Google hours", fix: "Search your business name on Google while signed in, choose Edit profile, then Hours. Add the next holiday while you’re there." },
  { q: "Have you added a photo to Google in the last month?", title: "Add 3 photos to Google", fix: "One of the front door so people can find it, one of the inside, and one of your best seller." },
  { q: "Does every Google review from the last 3 months have a reply?", title: "Reply to your last 5 reviews", fix: "Mention one thing the person wrote about. For a bad one, say what you’ll do and give them a way to reach you." },
  { q: "Did every comment and message this week get an answer?", title: "Clear your inbox", fix: "Check message requests too. People you don’t follow can end up in there, new customers included." },
  { q: "Can someone book, order or call you in one tap from your profile?", title: "Add one button", fix: "Pick the one thing you want people to do. Put that link in your bio and take the other links out." },
  { q: "Do Apple Maps and Yelp show the same phone number and address as Google?", title: "Match your listings", fix: "Look yourself up on both. If a number or address is old, claim the listing and change it. It’s free on both." },
  { q: "Do you have a way to reach past customers that isn’t social media?", title: "Start an email list", fix: "Put a sign-up card by the register or a link on your receipts. Ten names is a fine start." },
];
type Answer = "yes" | "no" | "unsure";

export default function PageCheck() {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const score = answers.filter((a) => a === "yes").length;
  const fixes = questions.filter((_, i) => answers[i] && answers[i] !== "yes");
  const verdict = score === 10 ? "You might not need us." : score >= 7 ? "You’re in good shape." : score >= 4 ? "Good bones, a few leaks." : "Lots to win here.";

  return (
    <div id="check" data-card="" className="scroll-mt-28 self-start bg-white p-6 text-slate-900 md:p-10">
      <h2>Check Your Page</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">Ten quick questions. You get a score and a fix for everything you missed. Your answers stay on your screen.</p>
      <div className="mt-9">
            {!done ? (
              <div>
                <div className="flex gap-1.5" role="img" aria-label={`Question ${step + 1} of ${questions.length}`}>
                  {questions.map((item, i) => <span key={item.q} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-purple-600" : "bg-purple-200"}`} />)}
                </div>
                <p aria-live="polite" className="mt-8 min-h-[7.5rem] font-sub text-2xl text-balance md:text-3xl">{questions[step].q}</p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {([["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"]] as const).map(([value, label]) => (
                    <button key={value} onClick={() => setAnswers([...answers, value])} className="cursor-pointer rounded-full border border-slate-900 px-1 py-3 font-semibold whitespace-nowrap md:py-3.5 md:text-lg transition-colors hover:bg-slate-900 hover:text-white">
                      {label}
                    </button>
                  ))}
                </div>
                <button onClick={() => setAnswers(answers.slice(0, -1))} className={`mt-5 py-2 font-semibold text-purple-600 hover:underline ${step === 0 ? "invisible" : ""}`}>Back</button>
              </div>
            ) : (
              <div aria-live="polite">
                <p className="font-display text-6xl text-purple-600 md:text-8xl">{score} of 10</p>
                <p className="mt-3 text-2xl font-bold text-slate-900">{verdict}</p>
                {fixes.length > 0 && <p className="mt-2 text-lg text-slate-600">{fixes.length === 1 ? "One thing to fix:" : "Start at the top and do one a day."}</p>}
                <ol className="mt-6 border-t border-slate-300">
                  {fixes.map((f, i) => (
                    <li key={f.title} className="flex gap-5 border-b border-slate-300 py-5">
                      <span className="font-sub text-xl text-purple-600">{i + 1}</span>
                      <div><p className="text-lg font-bold text-slate-900">{f.title}</p><p className="mt-1 leading-relaxed text-slate-600">{f.fix}</p></div>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link href="/#contact" className="cp-btn">
                    Have a person check it, free
                  </Link>
                  <button onClick={() => setAnswers([])} className="inline-flex items-center gap-2 py-3 font-semibold text-purple-600 hover:underline"><RotateCcw className="h-4 w-4" /> Start over</button>
                </div>
              </div>
            )}
      </div>
    </div>
  );
}
