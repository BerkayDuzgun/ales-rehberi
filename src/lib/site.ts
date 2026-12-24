import type { Metadata } from "next";

export const SITE = {
  name: "Lisansüstü Yolu",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  base: (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  adClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
};
/** Reklam yerleri (_ortak/REKLAM.md). Yerin kendi slotu yoksa genel NEXT_PUBLIC_ADSENSE_SLOT kullanılır. */
export type ReklamYeri = "liste" | "sonuc" | "yan" | "icerik";
const GENEL_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT || "";
export const REKLAM_SLOT: Record<ReklamYeri, string> = {
  liste: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTE || GENEL_SLOT,
  sonuc: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SONUC || GENEL_SLOT,
  yan: process.env.NEXT_PUBLIC_ADSENSE_SLOT_YAN || GENEL_SLOT,
  icerik: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ICERIK || GENEL_SLOT,
};
/** Önizleme: kimlik olmadan kesikli "Reklam alanı" kutuları (yerleşimi görmek için) */
export const REKLAM_ONIZLEME = process.env.NEXT_PUBLIC_REKLAM_ONIZLEME === "1";
/** Mutlak adreslerin kökü: alan adı + (GitHub Pages için) alt yol */
export const KOK = SITE.url + SITE.base;
/** Gerçek reklam: yayıncı kimliği ve en az bir yerin slotu tanımlı. Onay bandı ve yasal metinler buna bakar. */
export const REKLAM = !!SITE.adClient && Object.values(REKLAM_SLOT).some(Boolean);
/** Yasal sayfaların son güncellenme tarihi */
export const YASAL_GUNCELLEME = "24 Aralık 2026";
/** Sitemap lastmod: içerik değişince elle güncellenir */
export const SITE_GUNCELLEME = "2026-12-24";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && typeof window === "undefined")
  console.warn("UYARI: NEXT_PUBLIC_SITE_URL boş; canonical, sitemap ve og adresleri localhost olacak.");

/** Üst menü (dar ekranda yatay kayar) */
export const MENU = [["/takvim/", "Takvim"], ["/gecerlilik-suresi/", "Geçerlilik"], ["/kadro-puani/", "Kadro puanı"], ["/lisansustu-puani/", "Lisansüstü puanı"], ["/asgari-puanlar/", "Asgari puanlar"], ["/rehber/", "Rehber"], ["/sss/", "SSS"]] as const;

export const PAGES = ["/", "/takvim/", "/gecerlilik-suresi/", "/kadro-puani/", "/lisansustu-puani/", "/asgari-puanlar/", "/rehber/", "/sss/", "/hakkinda/", "/iletisim/",
  "/gizlilik-politikasi/", "/cerez-politikasi/", "/kullanim-kosullari/"];

/** Paylaşım görseli: kimlik ortadaki 630×630 karede (WhatsApp kare kırpar). Değişince dosya adındaki sürümü artır. */
const OG_GORSEL = { url: `${KOK}/og-1.png`, width: 1200, height: 630, type: "image/png", alt: "Lisansüstü Yolu logosu: ALES rehberi" };

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = KOK + path;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, locale: "tr_TR", type: "website", images: [OG_GORSEL] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: OG_GORSEL.url, alt: OG_GORSEL.alt }] },
  };
}
