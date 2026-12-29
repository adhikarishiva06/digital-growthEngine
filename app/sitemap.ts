import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services", "/work", "/free", "/privacy"].map((path) => ({ url: `${siteUrl}${path}` }));
}
