"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck, MessageSquarePlus } from "lucide-react";

const outcomes = [
  {
    id: "discovery",
    benefit: "More People Finding You",
    description: "We post where local people already look, and keep your Google profile right so you’re easy to find and easy to reach.",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: "authority",
    benefit: "More People Trusting You",
    description: "Real photos, current hours and answered reviews. When someone checks you out, your page looks open and cared for.",
    icon: ShieldCheck,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: "retention",
    benefit: "More of Them Buying",
    description: "We answer comments and messages every day, so a question about booking doesn’t sit there until next week.",
    icon: MessageSquarePlus,
    color: "bg-purple-100 text-purple-600",
  }
];

export default function HowWeHelpSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            What We Work Toward
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything we do comes back to three things: more people finding you, more people trusting you, and more of them buying.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <motion.div 
                key={outcome.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm lift-card relative overflow-hidden flex flex-col"
              >
                {/* Decorative background shape */}
                <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-20 ${outcome.color.split(' ')[0]}`}></div>
                
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative z-10 ${outcome.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">
                  {outcome.benefit}
                </h3>
                
                <p className="text-slate-600 leading-relaxed relative z-10">
                  {outcome.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
