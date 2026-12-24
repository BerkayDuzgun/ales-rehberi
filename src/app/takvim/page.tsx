import { TabloKutusu } from "@/components/TabloKutusu";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Kaynak } from "@/components/Kaynak";
import { Kirinti } from "@/components/Kirinti";
import { ALES, KAYNAK, OTURUM_2026, OTURUM_2027, type Oturum } from "@/lib/ales";
import { aralikYaz, tarihYaz } from "@/lib/bicim";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ALES 2027 sınav takvimi: başvuru, sınav ve sonuç tarihleri – Lisansüstü Yolu",
  "2027-ALES/1, ALES/2 ve ALES/3 başvuru, geç başvuru, sınav ve sonuç tarihleri ÖSYM takviminden; 2026 oturumlarının kılavuz tarihleri.", "/takvim/");

function Tablo({ baslik, oturumlar, sonuc }: { baslik: string; oturumlar: Record<string, Oturum>; sonuc: boolean }) {
  return (
    <TabloKutusu ad={baslik}>
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">{baslik}</caption>
        <thead><tr className="border-b-2 border-metin text-sm text-soluk">
          <th scope="col" className="py-2 pr-3 font-semibold">Oturum</th><th scope="col" className="py-2 pr-3 font-semibold">Başvuru</th>
          <th scope="col" className="py-2 pr-3 font-semibold">Geç başvuru</th><th scope="col" className="py-2 pr-3 font-semibold">Sınav</th>
          {sonuc && <th scope="col" className="py-2 font-semibold">Sonuç</th>}
        </tr></thead>
        <tbody>{Object.entries(oturumlar).map(([ad, o]) => (
          <tr key={ad} className="border-b border-cizgi align-top">
            <th scope="row" className="py-3 pr-3 font-serif text-lg font-semibold">{ad}</th>
            <td className="rakam py-3 pr-3">{aralikYaz(o.basvuru.baslangic, o.basvuru.bitis)}</td>
            <td className="rakam py-3 pr-3">{tarihYaz(o.gecBasvuruGunu)}</td>
            <td className="rakam py-3 pr-3 font-semibold">{tarihYaz(o.sinavTarihi, true)}</td>
            {sonuc && <td className="rakam py-3">{o.sonucTarihi ? tarihYaz(o.sonucTarihi) : "—"}</td>}
          </tr>))}</tbody>
      </table>
    </TabloKutusu>
  );
}

export default function Sayfa() {
  const s = ALES.sinav, fark = ALES.kilavuzFarklari[0];
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <Kirinti yol={[["Takvim", "/takvim/"]]} />
      <p className="ust">Sınav takvimi</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">ALES 2027 sınav takvimi</h1>
      <p className="max-w-2xl text-lg text-soluk">ÖSYM 2027&apos;de ALES&apos;i üç kez yapacak. Tarihler ÖSYM&apos;nin sınav takviminden alındı; kılavuz yayımlanınca değişebilir, başvurmadan önce ÖSYM duyurusuna bak.</p>
      <h2 className="mt-8 mb-3 text-2xl font-semibold">2027 oturumları</h2>
      <Tablo baslik="2027 ALES oturumları" oturumlar={OTURUM_2027} sonuc />
      <ul className="mt-4 list-disc space-y-1 pl-5">
        <li>Geç başvuru tek gündür ve sınav ücreti o gün %{s.gecBasvuruArtisYuzde} artırımlı, yalnızca ÖSYM&apos;nin ödeme sayfasından kartla ödenir (2026 kılavuzu md. 2.1).</li>
        <li>Sonuç tarihinden itibaren puanın {s.gecerlilikYil} yıl geçerlidir: <Link className="font-medium text-marka underline decoration-vurgu underline-offset-4" href="/gecerlilik-suresi/">geçerlilik süresini hesapla</Link>.</li>
      </ul>
      <h2 className="mt-10 mb-3 text-2xl font-semibold">2026 oturumları</h2>
      <p className="mb-3 text-soluk">2026 kılavuzlarındaki tarihler. Sonuç tarihleri kılavuzda yer almadığı için gösterilmiyor.</p>
      <Tablo baslik="2026 ALES oturumları" oturumlar={OTURUM_2026} sonuc={false} />
      {fark && <p className="mt-3 text-sm text-soluk">{fark.oturum} sınav tarihi ilk kılavuzda {tarihYaz(fark.deger)} olarak yazılıydı, sonraki kılavuzlarda {tarihYaz(fark.esas)} oldu; tabloda sonraki kılavuzun tarihi var.</p>}
      <h2 className="mt-10 mb-3 text-2xl font-semibold">Sınav günü</h2>
      <dl className="grid gap-px overflow-hidden rounded-kose border border-cizgi bg-cizgi sm:grid-cols-4">
        {[["Başlangıç", s.baslangicSaati], ["Süre", `${s.sureDakika} dakika`], ["Soru", `${s.testler.sayisal} sayısal + ${s.testler.sozel} sözel`], ["2026 ücreti", `${s.ucretTL.toLocaleString("tr-TR")} TL`]].map(([a, b]) => (
          <div key={a} className="bg-kart p-4"><dt className="text-sm text-soluk">{a}</dt><dd className="rakam mt-1 font-serif text-xl font-semibold">{b}</dd></div>))}
      </dl>
      <p className="mt-3 text-soluk">Saat 10.00&apos;dan sonra sınav binasına alınmazsın; ayrıntılar <Link className="font-medium text-marka underline decoration-vurgu underline-offset-4" href="/rehber/ales-basvurusu-ve-sinav-gunu/">başvuru ve sınav günü</Link> yazısında. 2027 ücreti kılavuzla açıklanacak.</p>
      <AdSlot yer="icerik" />
      <Kaynak><ul>
        <li>{KAYNAK.takvim}: 2027 tarihleri.</li>
        <li>{KAYNAK.kilavuz} (ALES/1, ALES/2, ALES/3): 2026 tarihleri, saat, süre, soru sayısı, ücret.</li>
      </ul></Kaynak>
    </article>
  );
}
