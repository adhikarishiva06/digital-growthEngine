// The company, not a person: no names or faces. Every line is true today, so keep it that way.
const promises = [
  ["Your accounts stay yours", "Every page, profile and login stays in your name. We never ask for your passwords."],
  ["You talk to us", "The people on your first call are the people who do the work."],
  ["You see the real numbers", "Good month or bad, it’s in the report, and we go over it with you."],
];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="bg-white px-5 pb-20 md:px-12 md:pb-36">
      <h2 className="text-slate-900">Who We Are</h2>
      <p className="cp-sans mt-6 max-w-5xl text-balance text-slate-900 md:mt-8">We’re a small team in the Chicago area. We run the marketing for local businesses, so the owner can run the business.</p>
      <ul className="mt-12 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
        {promises.map(([title, text]) => (
          <li key={title} className="border-t border-slate-300 pt-6">
            <h3 className="font-sub text-[1.45rem] text-purple-600 md:text-[1.75rem]">{title}</h3>
            <p className="mt-3 max-w-sm text-pretty text-lg leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
