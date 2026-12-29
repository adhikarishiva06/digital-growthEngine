import type { ReactNode } from "react";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import { display } from "@/lib/fonts";
import StreetFooter from "./StreetFooter";
import "@/app/home.css";

// The frame around every page except the homepage: same menu, letters and footer.
export default function InnerPage({ children, after }: { children: ReactNode; after?: string }) {
  return (
    <main className={`${display.variable} look lights relative min-h-screen bg-white`}>
      <MotionProvider>
        <Navbar overPhoto fullName />
        <div aria-hidden="true" className="cp-fog"><i /><i /><i /></div>
        {children}
        <StreetFooter after={after} />
      </MotionProvider>
    </main>
  );
}
