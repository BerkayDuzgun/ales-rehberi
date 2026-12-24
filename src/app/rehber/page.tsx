import Link from "next/link";
import { Kirinti } from "@/components/Kirinti";
import { YAZILAR } from "@/lib/rehber";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ALES rehberi: puan hesabı, lisansüstü şartları, akademik kadro alımı – Lisansüstü Yolu",
  "ALES puanının nasıl hesaplandığı, yüksek lisans ve doktora için ALES şartları, araştırma görevlisi alım süreci ve başvuru: resmî belgelere dayanan yazılar.", "/rehber/");

export default function Sayfa() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Kirinti yol={[["Rehber", "/rehber/"]]} />
      <p className="ust">Rehber</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">ALES rehberi</h1>
      <p className="max-w-2xl text-lg text-soluk">Her yazı ÖSYM kılavuzuna ya da Resmî Gazete&apos;deki yönetmeliğe dayanır; dayandığı madde yazının sonunda yazılıdır.</p>
      <ol className="mt-8 border-t border-metin">
        {YAZILAR.map((y, i) => (
          <li key={y.slug} className="border-b border-cizgi">
            <Link href={`/rehber/${y.slug}/`} className="group grid grid-cols-[2.5rem_1fr] gap-x-3 py-5">
              <span aria-hidden className="rakam font-serif text-3xl text-vurgu-metin">{i + 1}</span>
              <span><span className="block font-serif text-2xl font-semibold group-hover:underline group-hover:decoration-vurgu group-hover:underline-offset-4">{y.baslik}</span>
                <span className="mt-1 block text-soluk">{y.ozet}</span></span>
            </Link>
          </li>))}
      </ol>
    </div>
  );
}
