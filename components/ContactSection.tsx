"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { sendLead } from "@/lib/sendLead";
import { useBusinessName } from "@/lib/businessName";
import CheckSheet from "./lights/CheckSheet";

// 16px text keeps iPhones from zooming in when a field is tapped.
const field = "w-full rounded-none border-0 border-b border-slate-400 bg-transparent px-0 py-2 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-purple-600 focus:shadow-[0_1px_0_0_var(--color-purple-600)] focus:outline-none";

export default function ContactSection() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  // Starts with the name typed in the opening, until someone changes it here.
  const signName = useBusinessName();
  const [business, setBusiness] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // One box takes an email or a phone number.
    const box = e.currentTarget.elements.namedItem("contact") as HTMLInputElement;
    const contact = box.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isEmail && (/[^\d\s().+-]/.test(contact) || contact.replace(/\D/g, "").length < 10)) {
      box.setCustomValidity("Add an email, or a phone number with the area code.");
      box.reportValidity();
      return;
    }
    setFormState("submitting");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    delete data.contact;
    data[isEmail ? "email" : "phone"] = contact;
    data._subject = "New Lead from Contact Form";
    if (isEmail) data._autoresponse = "Hi there,\n\nThank you for reaching out to Digi Growth Engine! You’ll get your Lights On Check within 2 business days.\n\nBest,\nThe Digi Growth Engine Team";

    sendLead(data)
      .then(() => setFormState("success"))
      .catch(() => setFormState("error"));
  };

  return (
    <section id="contact" className="bg-[#faf7f4] relative overflow-hidden py-16 md:py-36">
      <div className="px-5 md:px-12">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-20">

          {/* Left Side: Copy & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="flex flex-col"
          >
            <h2 className="text-slate-900">The Lights On Check</h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-700 md:text-xl">
              This is our free audit. We look you up the way a stranger nearby would, on Google, Instagram and ChatGPT. Within 2 business days you get one page with what they see and 3 things to fix. It’s yours to keep, whether you hire us or not.
            </p>
          </motion.div>

          {/* Right Side: Lead Capture Form */}
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="rounded-xl bg-white p-6 sm:p-10 md:p-12 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            {formState === "success" ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-purple-600 mb-6 mx-auto" />
                </motion.div>
                <h3 className="mb-3 font-sub text-[1.75rem] md:text-3xl text-slate-900">Request Received!</h3>
                <p className="text-slate-600 mb-8">
                  You’ll get your Lights On Check within 2 business days.
                </p>
                <button 
                  onClick={() => setFormState("idle")}
                  className="text-purple-600 font-semibold hover:text-purple-800 transition-colors"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                <div className="mb-7">
                  <h3 className="mb-2 font-sub text-[1.75rem] md:text-3xl text-slate-900">Get Your Free Audit</h3>
                  <p className="text-slate-600">Tell us about your business and we’ll take a look.</p>
                </div>

                <div className="space-y-0.5">
                  <label htmlFor="auditName" className="text-sm font-medium text-slate-600">Your Name</label>
                  <input required type="text" id="auditName" name="name" autoComplete="name" className={field} placeholder="Jane Doe" />
                </div>

                <div className="space-y-0.5">
                  <label htmlFor="auditBusiness" className="text-sm font-medium text-slate-600">Business Name</label>
                  <input required type="text" id="auditBusiness" name="business" value={business ?? signName} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" className={field} placeholder="Your Business" />
                </div>

                <div className="space-y-0.5">
                  <label htmlFor="auditContact" className="text-sm font-medium text-slate-600">Email or Phone</label>
                  <input required type="text" id="auditContact" name="contact" autoComplete="email" autoCapitalize="none" onInput={(e) => e.currentTarget.setCustomValidity("")} className={field} placeholder="jane@yourbusiness.com" />
                </div>

                <div className="space-y-0.5">
                  <label htmlFor="auditWhere" className="text-sm font-medium text-slate-600">Town or Instagram Handle (optional)</label>
                  <input type="text" id="auditWhere" name="where_to_look" autoCapitalize="none" className={field} placeholder="So we find the right one" />
                </div>

                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-purple-600 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 disabled:opacity-70"
                >
                  {formState === "submitting" ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Send Request <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
                {formState === "error" && (
                  <p role="alert" className="text-sm text-center text-red-700">That didn’t send. Try again, or email hello@digigrowthengine.com.</p>
                )}
                <p className="text-sm text-center text-slate-500 mt-3">We only use this to reply to you. <Link href="/privacy" className="underline">Privacy</Link></p>
              </form>
            )}
          </motion.div>

          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-2"><CheckSheet /></div>

          <address className="lg:col-start-2 lg:row-start-3 flex flex-col items-start gap-2 text-xl font-semibold not-italic text-slate-900 md:gap-3 md:text-2xl">
            <a href="tel:+18474960392" className="underline-offset-8 hover:text-purple-600 hover:underline">(847) 496-0392</a>
            <a href="mailto:hello@digigrowthengine.com" className="max-w-full underline-offset-8 hover:text-purple-600 hover:underline">hello@digigrowthengine.com</a>
            <span>Chicago area</span>
          </address>
        </div>
      </div>
    </section>
  );
}
