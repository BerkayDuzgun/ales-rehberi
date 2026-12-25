import Link from "next/link";
import type { ReactNode } from "react";
import { tarihYaz } from "@/lib/bicim";
import { YAZILAR } from "@/lib/rehber";
import { KOK, SITE } from "@/lib/site";
import { AdSlot } from "./AdSlot";
import { JsonLd } from "./JsonLd";
import { Kaynak } from "./Kaynak";
import { Kirinti } from "./Kirinti";

/** Rehber yazısı: okuma sütunu, Article JSON-LD, sonda reklam yeri, kaynak ve diğer yazılar */
export function YaziKabugu({ slug, children, kaynak }: { slug: string; children: ReactNode; kaynak: ReactNode }) {
  const y = YAZILAR.find((x) => x.slug === slug)!;
  const adres = `/rehber/${slug}/`;
  return (
    <article className="yazi">
      <Kirinti yol={[["Rehber", "/rehber/"], [y.baslik, adres]]} />
      <JsonLd veri={{ "@context": "https://schema.org", "@type": "Article", headline: y.baslik, description: y.ozet, inLanguage: "tr", datePublished: y.tarih, dateModified: y.tarih,
        mainEntityOfPage: KOK + adres, url: KOK + adres, author: { "@type": "Organization", "@id": `${KOK}/#kurum`, name: SITE.name, url: `${KOK}/` }, publisher: { "@type": "Organization", "@id": `${KOK}/#kurum`, name: SITE.name, url: `${KOK}/`, logo: `${KOK}/simge/512.png` } }} />
      <p className="ust">Rehber</p>
      <h1>{y.baslik}</h1>
      <p className="-mt-2 text-lg text-soluk">{y.ozet}</p>
      <p className="text-sm text-soluk">Belgeler <time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time> tarihinde okundu.</p>
      {children}
      <AdSlot yer="icerik" />
      <Kaynak>{kaynak}</Kaynak>
      <nav aria-label="Diğer yazılar" className="mt-8">
        <p className="mb-1 font-serif text-lg font-semibold">Diğer yazılar</p>
        <ul className="list-none! pl-0!">{YAZILAR.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/rehber/${x.slug}/`}>{x.baslik}</Link></li>)}</ul>
      </nav>
    </article>
  );
}
