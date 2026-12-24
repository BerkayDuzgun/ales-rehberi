import type { MetadataRoute } from "next";
import { YAZILAR } from "@/lib/rehber";
import { KOK, PAGES, SITE_GUNCELLEME } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...YAZILAR.map((y) => `/rehber/${y.slug}/`)].map((p) => ({ url: KOK + p, lastModified: SITE_GUNCELLEME }));
}
