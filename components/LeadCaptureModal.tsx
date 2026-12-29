"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { sendLead } from "@/lib/sendLead";
import { useBusinessName } from "@/lib/businessName";

type LeadCaptureModalProps = { isOpen: boolean; onClose: () => void; interest: string };

const label = "block text-sm font-medium text-slate-600";
// 16px text keeps iPhones from zooming in when a field is tapped.
const field = "w-full rounded-none border-0 border-b border-slate-400 bg-transparent px-0 py-2 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-purple-600 focus:shadow-[0_1px_0_0_var(--color-purple-600)] focus:outline-none";

function QuoteWindow({ onClose, interest }: Omit<LeadCaptureModalProps, "isOpen">) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const signName = useBusinessName();
  const box = useRef<HTMLDivElement>(null);

  // Escape closes it, Tab stays inside it, the page behind stays still, and the button that opened it gets the focus back.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null, overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !box.current) return;
      const stops = [...box.current.querySelectorAll<HTMLElement>("button, input, textarea")], first = stops[0], last = stops[stops.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("keydown", key); document.documentElement.style.overflow = overflow; opener?.focus({ preventScroll: true }); };
  }, [onClose]);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // One box takes an email or a phone number, like the audit form.
    const input = e.currentTarget.elements.namedItem("contact") as HTMLInputElement, contact = input.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isEmail && (/[^\d\s().+-]/.test(contact) || contact.replace(/\D/g, "").length < 10)) {
      input.setCustomValidity("Add an email, or a phone number with the area code.");
      input.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    delete data.contact;
    data[isEmail ? "email" : "phone"] = contact;
    data._subject = "New Quote Request";
    data.Interest = interest;
    if (isEmail) data._autoresponse = "Hi there,\n\nThank you for reaching out to Digi Growth Engine! We have your quote request. We’ll reply within 2 business days with a price and what it includes.\n\nBest,\nThe Digi Growth Engine Team";
    setState("sending");
    sendLead(data).then(() => setState("sent")).catch(() => setState("failed"));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 text-slate-900">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-[#2b0716]/80 backdrop-blur-sm" />
      <motion.div
        ref={box} role="dialog" aria-modal="true" aria-labelledby="quote-title" tabIndex={-1}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
        className="relative max-h-[92svh] w-full max-w-md overflow-y-auto bg-white p-7 shadow-2xl focus:outline-none md:p-10"
      >
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"><X className="h-5 w-5" /></button>
        {state === "sent" ? (
          <div role="status" className="py-10 text-center">
            <Check aria-hidden="true" strokeWidth={1.5} className="mx-auto mb-5 h-12 w-12 text-purple-600" />
            <h3 id="quote-title" className="font-sub text-[1.75rem] md:text-3xl">Request Received</h3>
            <p className="mt-3 text-slate-600">We’ll reply within 2 business days with a price and what it includes.</p>
          </div>
        ) : (
          <>
            <h3 id="quote-title" className="pr-8 font-sub text-[1.75rem] md:text-3xl">Request a Quote</h3>
            <p className="mt-2 mb-6 text-slate-600">Tell us about your business. We’ll reply within 2 business days with a price.</p>
            <form onSubmit={send} className="space-y-4">
              <div><label htmlFor="quoteName" className={label}>Your Name</label><input required type="text" id="quoteName" name="name" autoComplete="name" className={field} placeholder="Jane Doe" /></div>
              <div><label htmlFor="quoteBusiness" className={label}>Business Name</label><input required type="text" id="quoteBusiness" name="business" defaultValue={signName} autoComplete="organization" className={field} placeholder="Your Business" /></div>
              <div><label htmlFor="quoteContact" className={label}>Email or Phone</label><input required type="text" id="quoteContact" name="contact" autoComplete="email" autoCapitalize="none" onInput={(e) => e.currentTarget.setCustomValidity("")} className={field} placeholder="jane@yourbusiness.com" /></div>
              <div><label htmlFor="quoteNeed" className={label}>What do you need help with? (optional)</label><textarea id="quoteNeed" name="help" rows={2} className={`${field} resize-none`} /></div>
              {state === "failed" && <p role="alert" className="text-sm text-red-700">That didn’t send. Try again, or email hello@digigrowthengine.com.</p>}
              <button type="submit" disabled={state === "sending"} className="mt-2 w-full cursor-pointer rounded-full bg-purple-600 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 disabled:opacity-70">{state === "sending" ? "Sending..." : "Request a Quote"}</button>
              <p className="text-center text-sm text-slate-500">No payment today. We’ll talk first and agree on the plan.</p>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default function LeadCaptureModal({ isOpen, onClose, interest }: LeadCaptureModalProps) {
  return <AnimatePresence>{isOpen && <QuoteWindow onClose={onClose} interest={interest} />}</AnimatePresence>;
}
