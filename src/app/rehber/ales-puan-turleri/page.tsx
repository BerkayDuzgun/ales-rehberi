import Link from "next/link";
import { TabloKutusu } from "@/components/TabloKutusu";
import { YaziKabugu } from "@/components/YaziKabugu";
import { AGIRLIK, ALES, KAYNAK, LU, OE, PUAN_TURU_AD, type PuanTuru } from "@/lib/ales";
import { sayiYaz } from "@/lib/bicim";
import { pageMeta } from "@/lib/site";

const SLUG = "ales-puan-turleri";
export const metadata = pageMeta("ALES puan türleri: sayısal, sözel, EA – Lisansüstü Yolu", "ALES'te puan türü seçilmez: herkese üç puan hesaplanır. Testlerin ağırlıkları, hangi türün sana lazım olduğu ve özel durumlar, kılavuz maddeleriyle.", `/rehber/${SLUG}/`);

export default function Sayfa() {
  const tur = Object.keys(AGIRLIK) as PuanTuru[];
  const oran = AGIRLIK.SAY.sayisal / AGIRLIK.SAY.sozel;
  return (
    <YaziKabugu slug={SLUG} kaynak={<ul><li>{KAYNAK.kilavuz}: md. 1.3, 1.5, 1.6, 1.7, 3.9 ve 3.10.</li></ul>}>
      <p>ALES&apos;e başvururken sayısal, sözel ya da eşit ağırlık diye bir seçim yapmazsın. Herkes aynı iki teste girer ve herkese üç ayrı puan hesaplanır. Hangisinin işine yarayacağını başvuracağın program ya da kadro belirler.</p>

      <h2>Herkese üç puan</h2>
      <p>Sınavda bir sayısal, bir sözel test vardır ({ALES.sinav.testler.sayisal} + {ALES.sinav.testler.sozel} soru; md. 1.3). Her testin ham puanı standart puana çevrilir; bu iki standart puandan her aday için <strong>sayısal, sözel ve eşit ağırlık</strong> olmak üzere üç ağırlıklı puan hesaplanır (md. 3.9). ÖSYM&apos;nin sonuç sayfasında üç ALES puanın da başarı sıralarıyla birlikte yer alır (md. 3.10) ve üçü de sonuç tarihinden itibaren {ALES.sinav.gecerlilikYil} yıl geçerlidir (md. 1.5).</p>

      <h2>Testlerin ağırlıkları</h2>
      <TabloKutusu ad="ALES puan türleri ve test ağırlıkları">
        <table className="w-full border-collapse text-left">
          <thead><tr className="border-b-2 border-metin text-sm text-soluk"><th scope="col" className="py-2 pr-3">Puan türü</th><th scope="col" className="py-2 pr-3">Sayısal testi</th><th scope="col" className="py-2">Sözel testi</th></tr></thead>
          <tbody>{tur.map((k) => (
            <tr key={k} className="border-b border-cizgi"><th scope="row" className="py-2 pr-3 font-semibold">{PUAN_TURU_AD[k]}</th>
              <td className="rakam py-2 pr-3">{sayiYaz(AGIRLIK[k].sayisal)}</td><td className="rakam py-2">{sayiYaz(AGIRLIK[k].sozel)}</td></tr>))}</tbody>
        </table>
      </TabloKutusu>
      <p>Tablodan çıkan sonuç: sayısal puanda sayısal testteki bir standart puanlık fark, sözel testteki aynı farktan {sayiYaz(oran)} kat fazla etki eder; sözel puanda bunun tersi geçerlidir. Eşit ağırlıkta iki test aynı ağırlıktadır. Yine de hiçbir puan türü tek testten oluşmaz: sözel puanda bile sayısal testin ağırlığı {sayiYaz(AGIRLIK.SOZ.sayisal)} olarak kalır. Ağırlıklı puanın 100&apos;lük ALES puanına nasıl çevrildiği <Link href="/rehber/ales-puani-nasil-hesaplanir/">ALES puanı nasıl hesaplanır?</Link> yazısında.</p>

      <h2>Hangi puan türü sana lazım?</h2>
      <ul>
        <li><strong>Lisansüstü başvuru:</strong> başvurduğun programın puan türündeki puanın geçerlidir ve asgari puan o türde aranır: en az {LU.yuksekLisansVeDoktora}, lisans diplomasıyla doktorada en az {LU.lisanslaDoktora} (md. 1.7). Programın puan türü üniversitenin ilanında yazar.</li>
        <li><strong>Araştırma görevlisi ve öğretim görevlisi kadroları:</strong> kadronun alanındaki puan türünde en az {OE.md6.alesEnAz} alanlar başarılı sayılır (md. 1.6). Puan türü kadro ilanında belirtilir.</li>
        <li><strong>Sanatta yeterlik:</strong> güzel sanatlar ve konservatuvar dışındaki programlardan mezun olanlar için <strong>sözel</strong> puan aranır: yüksek lisans derecesiyle en az {LU.sanattaYeterlikSozel.yuksekLisansla}, lisans derecesiyle en az {LU.sanattaYeterlikSozel.lisansla} (md. 1.7).</li>
        <li><strong>Temel tıp bilimlerinde doktora:</strong> ALES&apos;in <strong>sayısal</strong> puanından en az {LU.temelTipDoktora.alesSayisal} gerekir; tıp fakültesi mezunları bunun yerine TUS temel tıp puanıyla (en az {LU.temelTipDoktora.tusTemelTip}) da başvurabilir (md. 1.7).</li>
      </ul>
      <p>Senatolar bu puanların üzerinde puan isteyebilir (md. 1.7); kesin şart her zaman ilandadır. Hangi alanda başvuracağını sınavdan önce biliyorsan, yukarıdaki ağırlıklar hangi testin puanına daha çok etki edeceğini gösterir.</p>

      <h2>Puanınla ne yapabilirsin?</h2>
      <ul>
        <li><Link href="/lisansustu-puani/">Lisansüstü başvuru puanını hesapla</Link>: ilandaki oranlarla.</li>
        <li><Link href="/kadro-puani/">Kadro puanını hesapla</Link>: Arş. Gör. ve Öğr. Gör. alımları için.</li>
        <li><Link href="/gecerlilik-suresi/">Geçerlilik süresini hesapla</Link>.</li>
      </ul>
    </YaziKabugu>
  );
}
