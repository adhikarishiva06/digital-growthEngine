import type { Metadata } from "next";

export const siteUrl = "https://digigrowthengine.com";

// Title, description, the page's one official address, and the picture for shared links.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Digi Growth Engine",
      type: "website",
      images: [{
        url: `${siteUrl}/brand/share.png`,
        width: 1200,
        height: 630,
        alt: "Digi Growth Engine. Social media, Google and ads for local businesses in the Chicago area.",
      }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Tells Google who the business is. No street address, because we don't have a public one.
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Digi Growth Engine",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/brand/logo-plum.svg`,
  description: "Social media, Google profile, ads and email for local businesses in the Chicago area.",
  email: "hello@digigrowthengine.com",
  telephone: "+1-847-496-0392",
  areaServed: "Chicago area",
};
