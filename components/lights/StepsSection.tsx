import LightSteps, { type Step } from "./LightSteps";

const steps: Step[] = [
  { title: "Lights On Check", text: "Our free audit. We look you up like a stranger nearby would and send you 3 things to fix, within 2 business days." },
  { title: "One Goal", text: "We pick one goal with you for the first 90 days, like more calls or bookings." },
  { title: "You Approve", text: "We write, design and edit. You see every post before it goes up." },
  { title: "Monthly Report", text: "Each month you get a report that shows where your goal stands, and we go over it on a call." },
];

// Runs straight into the dark pricing section below it.
export default function StepsSection() {
  return (
    <div className="bg-white">
      <section id="steps" data-dark="" className="nb bg-[#2b0716] px-5 pt-28 pb-16 text-white md:px-12 md:pt-40 md:pb-28">
        <h2>How We Work</h2>
        <div className="mt-12 md:mt-20"><LightSteps steps={steps} /></div>
      </section>
    </div>
  );
}
