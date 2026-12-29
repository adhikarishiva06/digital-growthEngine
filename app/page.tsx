import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import StickyAudit from "@/components/StickyAudit";
import PricingBuilder from "@/components/PricingBuilder";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Opening from "@/components/lights/Opening";
import ServiceCards from "@/components/lights/ServiceCards";
import WorkWall from "@/components/lights/WorkWall";
import StepsSection from "@/components/lights/StepsSection";
import NephewSection from "@/components/lights/NephewSection";
import WhoWeAre from "@/components/lights/WhoWeAre";
import NightBand from "@/components/lights/NightBand";
import StreetFooter from "@/components/lights/StreetFooter";
import { display } from "@/lib/fonts";
import { organization, pageMetadata } from "@/lib/site";
import "./home.css";

// Set here, not in the layout, so /fixes keeps its own title and preview.
export const metadata = pageMetadata(
  "/",
  "Chicago Area Social Media & Local SEO | Digi Growth Engine",
  "Social media, Google profile, ads and email for local businesses in the Chicago area, from restaurants to gyms to shops. Start with a free audit.",
);

export default function Home() {
  return (
    <main className={`${display.variable} look lights relative min-h-screen bg-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <MotionProvider>
        <Navbar overPhoto />
        {/* Whatever slides under the menu blurs away. */}
        <div aria-hidden="true" className="cp-fog"><i /><i /><i /></div>
        <Opening />
        <ServiceCards />
        <WorkWall />
        <NephewSection />
        <WhoWeAre />
        <StepsSection />
        <PricingBuilder />
        <NightBand />
        <FaqSection />
        <ContactSection />
        <StickyAudit />
        <StreetFooter />
      </MotionProvider>
    </main>
  );
}
