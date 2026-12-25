import type { Metadata, Viewport } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { CerezBandi, UstCubuk } from "@/components/Kabuk";
import { SwKayit } from "@/components/SwKayit";
import { SITE } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-fraunces", display: "swap" });
const publicSans = Public_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-public", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Lisansüstü Yolu – ALES rehberi",
  description: "ALES'e hazırlanan ve lisansüstü programlara başvuracak adaylar için bağımsız, resmî kaynaklara dayalı rehber.",
  applicationName: SITE.name, appleWebApp: { title: "Lisansüstü", capable: true, statusBarStyle: "default" }, formatDetection: { telephone: false },
  icons: { icon: [{ url: `${SITE.base}/favicon.svg`, type: "image/svg+xml" }, { url: `${SITE.base}/favicon-48.png`, sizes: "48x48", type: "image/png" }, { url: `${SITE.base}/favicon.ico`, sizes: "16x16 32x32 48x48" }], apple: { url: `${SITE.base}/simge/apple-180.png`, sizes: "180x180" } },
  // AdSense site doğrulaması: yalnızca yayıncı kimliği tanımlıyken
  ...(SITE.adClient ? { other: { "google-adsense-account": SITE.adClient } } : {}),
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FAF7F2" }, { media: "(prefers-color-scheme: dark)", color: "#17121A" }] };

const TEMA = `document.documentElement.dataset.js="1";try{var t=JSON.parse(localStorage.getItem("ales:tema"));if(t==="koyu"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.dataset.tema="koyu"}catch(e){}try{var o=JSON.parse(localStorage.getItem("ales:cerez"));if(o&&o!=="bekliyor")document.documentElement.dataset.onay=o}catch(e){}`;
const ALT = [["/sss/", "Sık sorulanlar"], ["/hakkinda/", "Hakkında"], ["/iletisim/", "İletişim"], ["/gizlilik-politikasi/", "Gizlilik"], ["/cerez-politikasi/", "Çerez politikası"], ["/cerez-politikasi/#tercih", "Çerez tercihleri"], ["/kullanim-kosullari/", "Kullanım koşulları"]] as const;
/** Kardeş siteler: aynı ekibin yayındaki rehberleri */
const KARDES: { url: string; ad: string; tur: string; yayinda: boolean }[] = [
  { url: "https://universiteyolu.com", ad: "Üniversite Yolu", tur: "YKS tercih rehberi", yayinda: true },
  { url: "https://kadroyolu.com.tr", ad: "Kadro Yolu", tur: "KPSS tercih rehberi", yayinda: true },
  { url: "https://liseyolu.com.tr", ad: "Lise Yolu", tur: "LGS lise rehberi", yayinda: true },
  { url: "https://uzmanlikyolu.com", ad: "Uzmanlık Yolu", tur: "TUS tercih rehberi", yayinda: false },
  { url: "https://disuzmanyolu.com", ad: "Diş Uzman Yolu", tur: "DUS tercih rehberi", yayinda: false },
];
/* Yayında olmayan site gösterilmez (kırık bağlantı yayımlanmaz). Açmak için yayinda: true yap
   ya da yayın ortamında NEXT_PUBLIC_KARDES_YAYINDA="lisansustuyolu.com,uzmanlikyolu.com" gibi alan adlarını ver. */
const ACIK = (process.env.NEXT_PUBLIC_KARDES_YAYINDA ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const KARDES_GORUNEN = KARDES.filter((k) => k.yayinda || ACIK.includes(new URL(k.url).hostname));

export default function Yerlesim({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${publicSans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: TEMA }} /></head>
      <body className="font-sans">
        <a href="#icerik" className="yazdirma fixed -top-24 left-2 z-50 inline-flex min-h-11 items-center rounded-kose border border-metin bg-kart px-4 font-semibold focus:top-2">İçeriğe geç</a>
        <CerezBandi />
        <UstCubuk />
        <main id="icerik" tabIndex={-1} className="min-h-[60vh]">{children}</main>
        <footer className="yazdirma mt-12 border-t border-metin px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] text-sm text-soluk md:pb-8">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Alt bilgi" className="flex flex-wrap gap-x-5">{ALT.map(([h, a]) => <Link key={h} href={h} prefetch={false} className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline">{a}</Link>)}</nav>
            <nav aria-label="Diğer rehberler" className="mt-2 flex flex-wrap items-center gap-x-5"><span>Diğer rehberler:</span>{KARDES_GORUNEN.map((k) => <a key={k.url} href={k.url} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{k.ad}<span className="sr-only"> ({k.tur})</span></a>)}</nav>
            <p className="mt-2 max-w-2xl">Lisansüstü Yolu bağımsız bir rehberdir; ÖSYM, YÖK veya herhangi bir üniversiteyle bağı yoktur. Sınav sonuçları ve başvurular yalnızca ilgili kurumların resmî sistemlerinden yürütülür.</p>
          </div>
        </footer>
        <SwKayit />
      </body>
    </html>
  );
}
