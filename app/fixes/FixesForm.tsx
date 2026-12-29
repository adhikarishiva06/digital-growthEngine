"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const HUBSPOT_URL =
  "https://api.hsforms.com/submissions/v3/integration/submit/247838820/91de888d-4e0a-42fa-b1eb-b360fe50e349";

type Status = "idle" | "sending" | "done" | "error";

export default function FixesForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const handle = String(data.get("instagram_handle") || "").trim();
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();

    const fields = [
      { objectTypeId: "0-2", name: "instagram_handle", value: handle },
      { objectTypeId: "0-2", name: "name", value: name },
      { objectTypeId: "0-1", name: "email", value: email },
    ];

    setStatus("sending");
    try {
      const res = await fetch(HUBSPOT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          context: { pageUri: window.location.href, pageName: "3 Free Fixes" },
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="py-10">
        <h2 className="text-slate-900" style={{ fontSize: "2.5rem" }}>Got it.</h2>
        <p className="mt-3 text-lg text-slate-600">We’ll go through your profile and email you your 3 fixes within 2 business days.</p>
        <Link href="/work" className="cp-btn mt-7">See Our Work</Link>
      </div>
    );
  }

  const label = "block text-sm font-medium text-slate-600";
  // 16px text keeps iPhones from zooming in when a field is tapped.
  const input = "w-full rounded-none border-0 border-b border-slate-400 bg-transparent px-0 py-2 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-purple-600 focus:shadow-[0_1px_0_0_var(--color-purple-600)] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="instagram_handle" className={label}>Instagram Handle</label>
        <input id="instagram_handle" name="instagram_handle" required autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="@yourbusiness" className={input} />
      </div>
      <div>
        <label htmlFor="name" className={label}>Business Name</label>
        <input id="name" name="name" required autoComplete="organization" placeholder="Your Business" className={input} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@yourbusiness.com" className={input} />
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-2 w-full cursor-pointer rounded-full bg-purple-600 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 disabled:opacity-70">
        {status === "sending" ? "Sending..." : "Send Me My 3 Fixes"}
      </button>
      {status === "error" && <p role="alert" className="text-center text-sm text-red-700">That didn’t go through. Try again, or email hello@digigrowthengine.com.</p>}
      <p className="text-center text-sm text-slate-500">We only use this to reply to you. <Link href="/privacy" className="underline">Privacy</Link></p>
    </form>
  );
}
