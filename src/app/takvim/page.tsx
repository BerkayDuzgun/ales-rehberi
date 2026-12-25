import { TabloKutusu } from "@/components/TabloKutusu";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Kaynak } from "@/components/Kaynak";
import { JsonLd } from "@/components/JsonLd";
import { Kirinti } from "@/components/Kirinti";
import { TakvimSiradaki } from "@/components/TakvimSiradaki";
import { ALES, KAYNAK, OTURUM_2026, OTURUM_2027, type Oturum } from "@/lib/ales";
import { aralikYaz, tarihYaz } from "@/lib/bicim";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ALES 2027 sınav takvimi – Lisansüstü Yolu", "2027-ALES/1, ALES/2 ve ALES/3 başvuru, geç başvuru, sınav ve sonuç tarihleri ÖSYM takviminden; 2026 oturumlarının kılavuz tarihleri.", "/takvim/");

/** 640 px altında satırlar kart olur: başlık satırı gizlenir, her hücre kendi etiketini gösterir */
const HUCRE = "py-3 pr-3 max-sm:flex max-sm:justify-between max-sm:gap-3 max-sm:p-0 max-sm:pt-1";
const Et = ({ children }: { children: string }) => <span className="text-soluk font-normal sm:hidden">{children}</span>;

function Tablo({ baslik, oturumlar, sonuc }: { baslik: string; oturumlar: Record<string, Oturum>; sonuc: boolean }) {
  return (
    <TabloKutusu ad={baslik}>
      <table className="w-full border-collapse text-left sm:min-w-[34rem]">
        <caption className="sr-only">{baslik}</caption>
        <thead className="max-sm:sr-only"><tr className="border-b-2 border-metin text-sm text-soluk">
          <th scope="col" className="py-2 pr-3 font-semibold">Oturum</th><th scope="col" className="py-2 pr-3 font-semibold">Başvuru</th>
          <th scope="col" className="py-2 pr-3 font-semibold">Geç başvuru</th><th scope="col" className="py-2 pr-3 font-semibold">Sınav</th>
          {sonuc && <th scope="col" className="py-2 font-semibold">Sonuç</th>}
        </tr></thead>
        <tbody>{Object.entries(oturumlar).map(([ad, o]) => (
          <tr key={ad} className="border-b border-cizgi align-top max-sm:block max-sm:py-3">
            <th scope="row" className="py-3 pr-3 font-serif text-lg font-semibold max-sm:block max-sm:p-0">{ad}</th>
            <td className={HUCRE}><Et>Başvuru</Et><span className="rakam">{aralikYaz(o.basvuru.baslangic, o.basvuru.bitis)}</span></td>
            <td className={HUCRE}><Et>Geç başvuru</Et><span className="rakam">{tarihYaz(o.gecBasvuruGunu)}</span></td>
            <td className={`${HUCRE} font-semibold`}><Et>Sınav</Et><span className="rakam">{tarihYaz(o.sinavTarihi, true)}</span></td>
            {sonuc && <td className={HUCRE}><Et>Sonuç</Et><span className="rakam">{o.sonucTarihi ? tarihYaz(o.sonucTarihi) : "—"}</span></td>}
          </tr>))}</tbody>
      </table>
    </TabloKutusu>
  );
}

export default function Sayfa() {
  const s = ALES.sinav, fark = ALES.kilavuzFarklari[0];
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      {/* Event: yalnız ad, tarih ve düzenleyen (ÖSYM); yer ve saat takvimde yok */}
      <JsonLd veri={{ "@context": "https://schema.org", "@graph": Object.entries(OTURUM_2027).map(([ad, o]) => ({ "@type": "Event", name: `2027-${ad}`, startDate: o.sinavTarihi, organizer: { "@type": "Organization", name: "ÖSYM", url: "https://www.osym.gov.tr" } })) }} />
      <Kirinti yol={[["Takvim", "/takvim/"]]} />
      <p className="ust">Sınav takvimi</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">ALES 2027 sınav takvimi</h1>
      <p className="max-w-2xl text-lg text-soluk">ÖSYM 2027&apos;de ALES&apos;i üç kez yapacak. Tarihler ÖSYM&apos;nin sınav takviminden alındı; kılavuz yayımlanınca değişebilir, başvurmadan önce ÖSYM duyurusuna bak.</p>
      <TakvimSiradaki />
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
