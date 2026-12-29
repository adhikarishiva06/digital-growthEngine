import { Bot, Camera, Globe, Mail, MapPin, MessagesSquare, Palette, Search, Smartphone, Sparkles, Target, type LucideIcon } from "lucide-react";

// Every service here is on the agency's approved list. Prices show only where they are already public.
export type Service = { name: string; text: string; points: string[]; icon: LucideIcon; proof?: string };
export type ServiceGroup = { id: string; title: string; text: string; services: Service[]; more?: string };

// Grouped by what people pay for, so nobody has to work out what is included.
export const serviceGroups: ServiceGroup[] = [
  {
    id: "every-plan",
    title: "In Every Plan",
    text: "Plans start at $999 a month. You get all four of these, plus a report and a call every month.",
    services: [
      { name: "Social Media Management", icon: Smartphone, text: "We plan, design, caption and schedule your posts for Instagram, Facebook and TikTok. You send clips from your phone, and we cut them into Reels.", points: ["3 posts a week, 12 a month", "4 Reels, 4 carousels, 4 photos or graphics", "Stories too", "You approve every post"] },
      { name: "Local SEO", icon: MapPin, text: "We keep your Google profile current with posts and photos. Don’t have one yet, or it’s been left alone for years? See Google Setup in Extras.", points: ["Google posts", "Hours and photos kept right"] },
      { name: "Comments, Messages and Reviews", icon: MessagesSquare, text: "We answer them every day, in your voice. That includes the bad reviews, but we check with you first on complaints.", points: ["Comments and messages", "Google review replies"] },
      { name: "Profile Makeover", icon: Sparkles, text: "In your first month we rewrite your bio and redo your highlights and covers, at no extra cost.", points: ["New bio", "Highlights and covers"] },
    ],
  },
  {
    id: "ads-and-search",
    title: "Ads and Search",
    text: "Our bigger plan has everything above plus these three. We price it for your business.",
    services: [
      { name: "Facebook and Instagram Ads", icon: Target, text: "We make the ads, show them to people in the area you serve, and check them every week.", points: ["Made for calls, bookings or visits", "A call button if you want the phone to ring", "You set the budget and pay Meta directly"] },
      { name: "Listings That Match", icon: Search, text: "Your name, address, phone and hours say the same thing everywhere people look.", points: ["Google and Apple Maps", "Bing and Yelp"] },
      { name: "AI SEO", icon: Bot, text: "Each month we ask ChatGPT and Google’s AI about your business. We can’t edit their answers. If something’s wrong, we correct the places they may read, like your listings and website.", points: ["Monthly check", "One website update a month"] },
    ],
  },
  {
    id: "extras",
    title: "Extras",
    text: "Add one only if you need it. We tell you the price before you decide.",
    services: [
      { name: "Email Marketing", icon: Mail, text: "We write and send an email to the customers on your list, so they have a reason to come back.", points: ["One email a month", "Best if you already have a customer list"], proof: "$89K+ in sales linked to emails for one restaurant, June 2025 to October 2026. That took one or two emails a month, plus automatic ones like a welcome email." },
      { name: "Content Shoots", icon: Camera, text: "Don’t want to film? We come to you with a shot list.", points: ["Up to 3 hours", "Extra, on any plan"] },
      { name: "Google Setup", icon: Globe, text: "No Google profile yet, or one nobody has touched in years? We set it up properly, once. After that, your plan keeps it current.", points: ["Business Profile", "Search Console for your website"] },
      { name: "Brand and Website", icon: Palette, text: "A logo, colors, fonts and a simple website that all look like the same business.", points: ["Up to 5 pages", "2 rounds of changes"] },
    ],
    more: "We also do event promotion, booking pages, flyers and LinkedIn. Just ask.",
  },
];
