import { useSyncExternalStore } from "react";

// The name typed in the opening. It shows on the shop's sign, then carries down to the audit form.
// It stays in the browser unless the visitor sends the form.
let name = "";
const listeners = new Set<() => void>();

export function setBusinessName(next: string) {
  name = next;
  listeners.forEach((tell) => tell());
}

export function useBusinessName() {
  return useSyncExternalStore(
    (tell) => { listeners.add(tell); return () => { listeners.delete(tell); }; },
    () => name,
    () => "",
  );
}
