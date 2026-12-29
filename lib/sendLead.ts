// One place for every contact form. Resolves only when the email service confirms it took the message.
export async function sendLead(data: Record<string, unknown>) {
  // On the local preview nothing is sent.
  if (window.location.hostname === "localhost") return;

  const res = await fetch("https://formsubmit.co/ajax/digigrowthengine@gmail.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || String(body.success) !== "true") throw new Error(body.message || "The message was not sent");
}
