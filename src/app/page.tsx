import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { KOK, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Lisansüstü Yolu – ALES rehberi", "ALES'e hazırlanan ve yüksek lisans ya da doktora başvurusu yapacak adaylar için bağımsız, resmî kaynaklara dayalı rehber.", "/");

/**
 * Faz 0 ana sayfası: yalnızca sitenin ne olduğunu ve neye dayandığını söyler.
 * Puan hesaplama, oturum bilgileri ve şartlar ÖSYM/Resmî Gazete belgeleri doğrulanınca eklenir; o zamana kadar vaat edilmez.
 */
export default function Ana() {
  const ld = [
    { "@context": "https://schema.org", "@type": "WebSite", "@id": `${KOK}/#site`, name: SITE.name, url: `${KOK}/`, inLanguage: "tr", publisher: { "@id": `${KOK}/#kurum` } },
    { "@context": "https://schema.org", "@type": "Organization", "@id": `${KOK}/#kurum`, name: SITE.name, url: `${KOK}/`, logo: `${KOK}/simge/512.png` },
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd veri={ld} />
      <p className="ust">ALES · Lisansüstü başvuru</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">Lisansüstüne giden yolda resmî bilgiler, tek yerde</h1>
      <p className="mt-5 max-w-2xl text-lg text-soluk">Lisansüstü Yolu, ALES&apos;e girecek ve yüksek lisans ya da doktora başvurusu hazırlayan adaylar için bağımsız bir rehberdir. Buradaki her sayı ÖSYM ve Resmî Gazete belgelerinden alınır; belgesi olmayan bilgi yazılmaz.</p>
      <div className="mt-10 grid gap-px overflow-hidden rounded-kose border border-cizgi bg-cizgi sm:grid-cols-2">
        <section className="bg-kart p-5">
          <h2 className="text-xl font-semibold">Hazırlanıyor</h2>
          <p className="mt-2 text-soluk">Resmî belgeler okunup iki ayrı yöntemle doğrulandıkça yeni bölümler bu sayfada açılacak. Doğrulanmamış bir bilgiyi yayımlamıyoruz.</p>
        </section>
        <section className="bg-kart p-5">
          <h2 className="text-xl font-semibold">Bilgilerin sende kalır</h2>
          <p className="mt-2 text-soluk">Üyelik yok. Girdiğin bilgiler yalnızca bu cihazda saklanır, sunucuya gönderilmez. Ayrıntılar <Link className="font-medium text-marka underline decoration-vurgu underline-offset-4" href="/gizlilik-politikasi/">gizlilik politikasında</Link>.</p>
        </section>
      </div>
      <AdSlot yer="icerik" />
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/sss/" className="btn-ana">Sık sorulan sorular</Link>
        <Link href="/hakkinda/" className="btn-sade">Hakkında ve kaynaklar</Link>
      </div>
    </div>
  );
}
