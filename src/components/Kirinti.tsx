import Link from "next/link";
import { KOK } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/** Kırıntı yolu + BreadcrumbList. Son öğe bulunulan sayfadır (bağlantısız). */
export function Kirinti({ yol }: { yol: [string, string][] }) {
  const tam: [string, string][] = [["Ana sayfa", "/"], ...yol];
  return (
    <nav aria-label="Kırıntı yolu" className="yazdirma mb-2 text-sm text-soluk">
      <JsonLd veri={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: tam.map(([name, a], i) => ({ "@type": "ListItem", position: i + 1, name, item: KOK + a })) }} />
      <ol className="flex flex-wrap items-center">
        {tam.map(([ad, a], i) => (
          <li key={a} className="flex items-center">
            {i > 0 && <span aria-hidden className="px-1.5">/</span>}
            {i < tam.length - 1
              ? <Link href={a} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{ad}</Link>
              : <span aria-current="page" className="inline-flex min-h-11 items-center text-metin">{ad}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
