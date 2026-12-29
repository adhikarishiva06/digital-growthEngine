"use client";

import { useState } from "react";
import { Check, Copy, Shuffle } from "lucide-react";

type Idea = [format: string, idea: string, firstLine: string];
const goals: { name: string; ideas: Idea[] }[] = [
  { name: "Fill a slow day", ideas: [
    ["Story", "Show the room at its quietest hour. People who hate waiting will thank you.", "Tuesday at 2 is the calmest it gets in here."],
    ["Photo", "Pick the one thing you’d suggest to someone with a free hour today.", "Got an hour this afternoon? Do this."],
    ["Reel", "Ten seconds of what’s happening behind the counter right now. No talking.", "Meanwhile, on a slow Tuesday."],
    ["Carousel", "Your week from quietest to busiest, one day per slide.", "When to come if you hate waiting."],
    ["Story", "Run a poll and let people choose tomorrow’s special, playlist or window display.", "You pick, we’ll do it."],
  ] },
  { name: "Show something new", ideas: [
    ["Reel", "Film the very first one being made, unboxed or put on the shelf.", "First one out."],
    ["Carousel", "Put the old version next to the new one and say what changed.", "Old one on the left. New one on the right."],
    ["Photo", "Say what it is, what it costs and how long it’s staying.", "It’s here, it’s $__, and it leaves on ____."],
    ["Story", "Ask the pickiest person on your team what they really think.", "We asked our toughest critic."],
    ["Reel", "Show the tries that didn’t work before the one that did.", "This took us ___ tries."],
  ] },
  { name: "Promote an event", ideas: [
    ["Photo", "Make a plain flyer: the day, the time, the price and how to book.", "Friday, 7 PM, $__."],
    ["Carousel", "Walk through the night hour by hour so nobody wonders what to expect.", "What happens after you walk in."],
    ["Reel", "Film the room going from empty to ready.", "Setting up for Friday."],
    ["Story", "Add a countdown sticker so people can set a reminder.", "Tap this so you don’t forget."],
    ["Photo", "The day after, thank people and give the next date while they’re still smiling.", "Last night was fun. Next one is ____."],
  ] },
  { name: "Get more reviews", ideas: [
    ["Photo", "Share a review next to a picture of the exact thing they wrote about.", "Someone wrote this on Sunday."],
    ["Story", "Link straight to your review page. Don’t offer anything in return, because Google doesn’t allow it.", "Got 30 seconds? This helps us more than you’d think."],
    ["Reel", "Have someone on the team read a kind review out loud for the first time.", "We saved this one for the camera."],
    ["Carousel", "Read your last 20 reviews and show the three things people mention most.", "You keep telling us the same three things."],
    ["Photo", "Show something you changed because a customer complained.", "You told us. We changed it."],
  ] },
  { name: "Answer a question", ideas: [
    ["Reel", "Take the question you hear most and answer it in one breath.", "Everyone asks us this."],
    ["Carousel", "Make a first-visit guide: where to park, which door, what to bring.", "First time here? Start with this."],
    ["Reel", "Walk from the parking lot to your door with the camera on.", "Where to park, and which door."],
    ["Photo", "Post your prices in type big enough to read on a phone.", "Here’s what it costs."],
    ["Story", "Put up a question box, then answer every one by tonight.", "Ask us anything. We’ll answer by 8."],
  ] },
  { name: "Let people meet you", ideas: [
    ["Photo", "Get close to someone’s hands while they work. Skip the posed group shot.", "These hands have done this ___ times."],
    ["Reel", "Film the hour before you open.", "6 AM, before anyone gets here."],
    ["Carousel", "Find a photo from your first month and put it next to today.", "Same corner, ___ years apart."],
    ["Story", "Ask each person on the team for the one thing they’d order or buy.", "What the staff really picks."],
    ["Photo", "With their OK, introduce a regular.", "This is ____. You’ve probably sat next to them."],
  ] },
];

export default function IdeaMachine() {
  const [goal, setGoal] = useState(0);
  const [n, setN] = useState(0);
  const [copied, setCopied] = useState(false);
  const { ideas } = goals[goal];
  const [format, idea, firstLine] = ideas[n];

  const show = (g: number, i: number) => { setGoal(g); setN(i); setCopied(false); };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${format}: ${idea}\nFirst line: ${firstLine}`);
      setCopied(true);
    } catch { setCopied(false); }
  };

  return (
    <section id="ideas" className="bg-white px-5 py-24 md:px-12 md:py-36">
      <div>
        <div>
          <h2 className="max-w-4xl text-slate-900 text-balance">Never Wonder What to Post</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">Pick what you need this week. You’ll get an idea and a first line you can use today, with your phone and nothing else.</p>

          <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <div className="grid grid-cols-2 content-start gap-2 lg:block" role="group" aria-label="What do you need this week?">
              {goals.map((g, i) => (
                <button key={g.name} onClick={() => show(i, 0)} aria-pressed={i === goal} className={`cursor-pointer transition-colors max-lg:rounded-full max-lg:border max-lg:px-1 max-lg:py-2.5 max-lg:text-[0.95rem] max-lg:font-semibold lg:text-left lg:block lg:w-full lg:border-b lg:border-slate-300 lg:py-5 lg:font-sub lg:text-2xl ${i === goal ? "text-purple-600 max-lg:border-purple-600 max-lg:bg-purple-600 max-lg:text-white" : "text-slate-600 max-lg:border-slate-300 hover:text-slate-900"}`}>
                  {g.name}
                </button>
              ))}
            </div>
            <div className="flex flex-col bg-[#faf7f4] p-6 md:p-12">
              <div aria-live="polite" className="flex-1">
                <p className="font-semibold text-purple-600">{format}</p>
                <p className="mt-4 font-sub text-2xl text-slate-900 text-balance md:min-h-[4.8em] md:text-4xl">{idea}</p>
                <p className="mt-6 text-slate-600">First line</p>
                <p className="mt-1 text-xl text-slate-900">“{firstLine}”</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => show(goal, (n + 1) % ideas.length)} className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"><Shuffle className="h-4 w-4" /> Give me another</button>
                <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-slate-900 px-6 py-3 font-semibold text-slate-900 hover:bg-slate-900 hover:text-white">{copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy it</>}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
