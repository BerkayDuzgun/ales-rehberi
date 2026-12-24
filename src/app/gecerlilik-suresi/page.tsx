import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { GecerlilikHesap } from "@/components/GecerlilikHesap";
import { Kaynak } from "@/components/Kaynak";
import { Kirinti } from "@/components/Kirinti";
import { ALES, KAYNAK, OTURUM_2027 } from "@/lib/ales";
import { tarihYaz } from "@/lib/bicim";
import { yilEkle } from "@/lib/hesap";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ALES kaç yıl geçerli? Geçerlilik süresi hesapla – Lisansüstü Yolu",
  "ALES sonuçları açıklandığı tarihten itibaren 5 yıl geçerlidir. Sonuç tarihini gir, puanının hangi güne kadar geçerli olduğunu ve başvuru gününde geçerli olup olmadığını gör.", "/gecerlilik-suresi/");

export default function Sayfa() {
  const yil = ALES.sinav.gecerlilikYil;
  const hazir = Object.entries(OTURUM_2027).filter(([, o]) => o.sonucTarihi).map(([ad, o]) => ({ ad: `2027-${ad}`, tarih: o.sonucTarihi! }));
  const ornek = Object.entries(OTURUM_2027)[0]!;
  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <Kirinti yol={[["Geçerlilik süresi", "/gecerlilik-suresi/"]]} />
      <p className="ust">Hesaplayıcı</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">ALES kaç yıl geçerli?</h1>
      <p className="text-lg">ALES sonuçları, <strong>açıklandığı tarihten itibaren {yil} yıl</strong> geçerlidir. Süre sınav gününden değil, sonuçların açıklandığı günden başlar.</p>
      <p className="mt-3 mb-6 text-soluk">Örnek: 2027-{ornek[0]} sonuçları {tarihYaz(ornek[1].sonucTarihi!)} tarihinde açıklanacak; bu oturumdan alınan puan {tarihYaz(yilEkle(ornek[1].sonucTarihi!, yil))} tarihine kadar geçerli olur.</p>
      <GecerlilikHesap yil={yil} hazir={hazir} />
      <div className="yazi px-0! py-0!">
        <h2>Nelere dikkat etmeli?</h2>
        <ul>
          <li><strong>Başvuru günü önemlidir.</strong> Puanının, başvuracağın ilanın son gününde geçerli olması gerekir.</li>
          <li><strong>Son gün belgede tanımlanmıyor.</strong> Kılavuz ve yönetmelik &quot;açıklandığı tarihten itibaren {yil} yıl&quot; der; bitiş gününün dahil olup olmadığını yazmaz. Bitişe birkaç gün kala başvuruyorsan kurumla teyit et.</li>
          <li><strong>Birden çok puanın varsa</strong> her oturumun süresi ayrı işler. Başvuruda genellikle istediğin geçerli puanı kullanırsın; kurumun ilanında aksi yazıyorsa ilana uy.</li>
          <li><strong>Kadro başvurularında</strong> merkezi sınav muafiyeti olanlar (doktora veya tıpta uzmanlık tamamlayanlar gibi) için ALES puanı {ALES.ogretimElemani.md6.muafiyetteAlesKabul} sayılır; ayrıntı <Link href="/kadro-puani/">kadro puanı</Link> sayfasında.</li>
        </ul>
      </div>
      <AdSlot yer="icerik" />
      <Kaynak><ul>
        <li>{KAYNAK.kilavuz} md. 1.5: &quot;Bu sınavın sonuçları, açıklandığı tarihten itibaren {yil} yıl süreyle geçerlidir.&quot;</li>
        <li>{KAYNAK.yonetmelikKisa} md. 5.</li>
        <li>{KAYNAK.takvim}: 2027 sonuç tarihleri.</li>
      </ul></Kaynak>
    </article>
  );
}
