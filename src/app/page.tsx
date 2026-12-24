import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { ALES, LU, OE, OTURUM_2027 } from "@/lib/ales";
import { aralikYaz, tarihYaz } from "@/lib/bicim";
import { YAZILAR } from "@/lib/rehber";
import { KOK, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Lisansüstü Yolu – ALES 2027 takvimi, geçerlilik süresi ve akademik kadro puanı",
  "ALES 2027 sınav tarihleri, puanının geçerlilik süresi, araştırma görevlisi ve öğretim görevlisi puanı hesaplama, yüksek lisans ve doktora için asgari ALES puanları: resmî belgelere dayanan rehber.", "/");

const bag = "font-medium text-marka underline decoration-vurgu underline-offset-4";

export default function Ana() {
  const ld = [
    { "@context": "https://schema.org", "@type": "WebSite", "@id": `${KOK}/#site`, name: SITE.name, url: `${KOK}/`, inLanguage: "tr", publisher: { "@id": `${KOK}/#kurum` } },
    { "@context": "https://schema.org", "@type": "Organization", "@id": `${KOK}/#kurum`, name: SITE.name, url: `${KOK}/`, logo: `${KOK}/simge/512.png` },
  ];
  const ozet: [string, string, string, string][] = [
    [`${ALES.sinav.gecerlilikYil} yıl`, "ALES sonucunun geçerlilik süresi, açıklandığı günden itibaren", "/gecerlilik-suresi/", "Süreni hesapla"],
    [`${OE.md6.alesEnAz}`, "araştırma görevlisi ve öğretim görevlisi için asgari ALES", "/kadro-puani/", "Kadro puanını hesapla"],
    [`${LU.yuksekLisansVeDoktora}`, "yüksek lisans için asgari ALES (kılavuz md. 1.7)", "/asgari-puanlar/", "Bütün asgari puanlar"],
    [`${LU.lisanslaDoktora}`, "lisans diplomasıyla doktora için asgari ALES (kılavuz md. 1.7)", "/rehber/lisansustu-ales-sarti/", "Lisansüstü şartları"],
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <JsonLd veri={ld} />
      <p className="ust">ALES · Lisansüstü başvuru · Akademik kadro</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">Lisansüstüne giden yolda resmî bilgiler, tek yerde</h1>
      <p className="mt-4 max-w-2xl text-lg text-soluk">Sınav tarihleri, puanının geçerliliği, yüksek lisans ve doktora şartları, araştırma görevlisi alımındaki puan hesabı. Her bilgi ÖSYM kılavuzundan ya da Resmî Gazete&apos;deki yönetmelikten alınır ve kaynağıyla yazılır.</p>

      <section aria-labelledby="takvim-b" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-metin pb-2">
          <h2 id="takvim-b" className="text-2xl font-semibold">2027 ALES oturumları</h2>
          <Link href="/takvim/" className={`inline-flex min-h-11 items-center ${bag}`}>Takvimin tamamı</Link>
        </div>
        <ol className="grid sm:grid-cols-3 sm:divide-x sm:divide-cizgi">
          {Object.entries(OTURUM_2027).map(([ad, o]) => (
            <li key={ad} className="border-b border-cizgi py-4 sm:border-b-0 sm:px-4 sm:first:pl-0">
              <p className="font-serif text-lg font-semibold">{ad}</p>
              <p className="rakam mt-1 font-serif text-2xl font-semibold">{tarihYaz(o.sinavTarihi)}</p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 text-sm">
                <dt className="text-soluk">Başvuru</dt><dd className="rakam">{aralikYaz(o.basvuru.baslangic, o.basvuru.bitis)}</dd>
                <dt className="text-soluk">Sonuç</dt><dd className="rakam">{o.sonucTarihi ? tarihYaz(o.sonucTarihi) : "—"}</dd>
              </dl>
            </li>))}
        </ol>
        <p className="mt-1 text-sm text-soluk">Kaynak: ÖSYM sınav takvimi (24 Aralık 2026&apos;da okundu).</p>
      </section>

      <section aria-labelledby="sayi-b" className="mt-10">
        <h2 id="sayi-b" className="mb-3 text-2xl font-semibold">Bilmen gereken dört sayı</h2>
        <ul className="grid gap-px overflow-hidden rounded-kose border border-cizgi bg-cizgi sm:grid-cols-2">
          {ozet.map(([n, a, h, l]) => (
            <li key={h} className="flex flex-col bg-kart p-5">
              <span className="rakam font-serif text-5xl font-semibold text-marka">{n}</span>
              <span className="mt-2 flex-1">{a}</span>
              <Link href={h} className={`mt-2 inline-flex min-h-11 items-center ${bag}`}>{l}</Link>
            </li>))}
        </ul>
        <p className="mt-2 text-sm text-soluk">Bunlar en düşük sınırlardır; senatolar daha yüksek puan isteyebilir. Kesin şart için ilana bak.</p>
      </section>

      <AdSlot yer="icerik" />

      <section aria-labelledby="rehber-b">
        <h2 id="rehber-b" className="mb-1 text-2xl font-semibold">Rehber</h2>
        <ul className="border-t border-metin">
          {YAZILAR.map((y) => (
            <li key={y.slug} className="border-b border-cizgi">
              <Link href={`/rehber/${y.slug}/`} className="group block py-4">
                <span className="block font-serif text-xl font-semibold group-hover:underline group-hover:decoration-vurgu group-hover:underline-offset-4">{y.baslik}</span>
                <span className="mt-1 block text-soluk">{y.ozet}</span>
              </Link>
            </li>))}
        </ul>
      </section>

      <section className="mt-10 kagit p-5">
        <h2 className="text-xl font-semibold">Netten ALES puanı neden hesaplamıyoruz?</h2>
        <p className="mt-2 text-soluk">ALES puanı, o oturuma giren adayların ortalamasına ve standart sapmasına göre hesaplanır; bu sayılar kılavuzda ve sonuçlarda yer almaz. Tahmini bir puan yerine formülün nasıl işlediğini <Link className={bag} href="/rehber/ales-puani-nasil-hesaplanir/">bu yazıda</Link> anlatıyoruz.</p>
      </section>
    </div>
  );
}
