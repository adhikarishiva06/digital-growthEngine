// A made-up chat, drawn as a joke. It is not a client and makes no claim about one.
const chat = [
  { day: "Tuesday" },
  { me: "Can you post the new special today?" },
  { him: "yeah after class" },
  { day: "Friday" },
  { me: "Did it go up?" },
  { him: "omg I forgot 😅" },
];

const jobs = [
  ["3 posts a week", "Planned a month ahead, so you can approve them early."],
  ["Every comment, message and review", "Answered daily. We check with you first on complaints."],
  ["Your Google profile", "Hours, photos and posts kept current."],
];

export default function NephewSection() {
  return (
    <section id="nephew" className="grid gap-9 bg-white px-5 pb-24 md:px-12 md:pb-40 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-10">
      <div className="lg:col-start-2 lg:row-start-1">
        <h2 className="text-balance text-slate-900">“My Nephew Posts for Me.”</h2>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-600 md:text-xl">Keep him. He can send us clips. Here’s what we do while he’s in class.</p>
      </div>
      <div role="img" aria-label="A text chat. Tuesday: Can you post the new special today? Yeah, after class. Friday: Did it go up? Oh my god, I forgot." className="bg-[#f7e9e4] px-5 py-9 text-lg leading-snug sm:px-9 md:py-12 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
        <p className="mb-6 text-center font-semibold text-slate-900">My Nephew</p>
        <div className="space-y-2.5">
          {chat.map(({ day, me, him }) => day
            ? <p key={day} className="pt-3 text-center text-sm text-slate-600">{day}</p>
            : <p key={me ?? him} className={`w-fit max-w-[82%] rounded-3xl px-5 py-3 ${me ? "ml-auto rounded-br-md bg-purple-600 text-white" : "rounded-bl-md bg-white text-slate-900"}`}>{me ?? him}</p>)}
        </div>
      </div>
        <dl className="border-t border-slate-300 lg:col-start-2 lg:row-start-2">
          {jobs.map(([title, text]) => (
            <div key={title} className="grid gap-1 border-b border-slate-300 py-4 sm:grid-cols-[1fr_1.15fr] sm:gap-6 md:py-5">
              <dt className="text-lg font-semibold leading-snug text-slate-900">{title}</dt>
              <dd className="leading-relaxed text-slate-600">{text}</dd>
            </div>
          ))}
        </dl>
    </section>
  );
}
