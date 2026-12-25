import { TabloKutusu } from "@/components/TabloKutusu";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { KadroHesap, type KadroVeri } from "@/components/KadroHesap";
import { JsGerekli } from "@/components/JsGerekli";
import { Kaynak } from "@/components/Kaynak";
import { Kirinti } from "@/components/Kirinti";
import { KAYNAK, OE } from "@/lib/ales";
import { pageMeta } from "@/lib/site";
import { DisBaglanti } from "@/components/DisBaglanti";

export const metadata = pageMeta("Arş. Gör. ve Öğr. Gör. puanı hesapla – Lisansüstü Yolu", "ALES, yabancı dil, lisans notu ve giriş sınavıyla ön ve nihai değerlendirme puanını yönetmelikteki oranlarla hesapla, asgari şartları gör.", "/kadro-puani/");

const HUCRE = "py-3 pr-3 max-sm:block max-sm:p-0 max-sm:pt-1.5";
const Et = ({ children }: { children: string }) => <span className="block text-xs text-soluk sm:hidden">{children}</span>;
const ETIKET: Record<string, string> = { ales: "ALES", dil: "Yabancı dil", lisans: "Lisans notu", giris: "Giriş sınavı", yazili: "Yazılı sınav" };

export default function Sayfa() {
  const veri: KadroVeri = {
    degerlendirme: OE.degerlendirme as KadroVeri["degerlendirme"],
    alesEnAz: OE.md6.alesEnAz, dilEnAz: OE.md6.yabanciDilEnAz, dilKadroDilEnAz: OE.md6.yabanciDilDilKadrolari, muafiyetAles: OE.md6.muafiyetteAlesKabul,
    onKat: OE.onDegerlendirmeKat, sozluBaraj: OE.sozluBaraj, nihaiBaraj: OE.nihaiBaraj,
  };
  const d = OE.degerlendirme;
  const satirlar = [["Araştırma görevlisi / öğretim görevlisi", d.diger, OE.nihaiBaraj], ["Yabancı dil kadrosu (md. 6/4)", d.dil, OE.nihaiBaraj], ["Meslek yüksekokulu", d.myo, OE.nihaiBaraj], ["Öncelikli alan doktora (md. 15/3)*", d.oncelikliDoktora, d.oncelikliDoktora.nihaiBaraj]] as const;
  const yaz = (a: Record<string, number>) => Object.entries(a).map(([k, w]) => `${ETIKET[k]} %${w}`).join(", ");
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <Kirinti yol={[["Kadro puanı", "/kadro-puani/"]]} />
      <p className="ust">Hesaplayıcı</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">Araştırma görevlisi ve öğretim görevlisi puanı</h1>
      <p className="mb-6 max-w-2xl text-lg text-soluk">Üniversitelerin Arş. Gör. ve Öğr. Gör. alımlarında adaylar iki kez puanlanır: önce sınava çağrılacakları belirlemek için, sonra kazananları belirlemek için. Oranlar yönetmelikte sabittir; puanlarını gir, iki puanı da gör.</p>
      <JsGerekli arac="Kadro puanı hesaplayıcısı" />
      <KadroHesap veri={veri} />
      <h2 className="mt-10 mb-3 text-2xl font-semibold">Yönetmelikteki oranlar</h2>
      <TabloKutusu ad="Yönetmelikteki oranlar tablosu">
        {/* 640 px altında her satır bir kart: başlıklar gizlenir, hücre kendi etiketini gösterir (yana kaydırma yok) */}
        <table className="w-full border-collapse text-left text-sm sm:min-w-[36rem]">
          <thead className="max-sm:sr-only"><tr className="border-b-2 border-metin text-soluk"><th scope="col" className="py-2 pr-3">Kadro</th><th scope="col" className="py-2 pr-3">Ön değerlendirme</th><th scope="col" className="py-2 pr-3">Nihai değerlendirme</th><th scope="col" className="py-2">Baraj</th></tr></thead>
          <tbody>{satirlar.map(([ad, x, b]) => (
            <tr key={ad} className="border-b border-cizgi align-top max-sm:block max-sm:py-3"><th scope="row" className="py-3 pr-3 font-semibold max-sm:block max-sm:p-0 max-sm:text-base">{ad}</th>
              <td className={HUCRE}><Et>Ön değerlendirme</Et>{yaz(x.on)}</td><td className={HUCRE}><Et>Nihai değerlendirme</Et>{yaz(x.nihai)}</td><td className={HUCRE}><Et>Baraj</Et><span className="rakam">{b}</span></td></tr>))}</tbody>
        </table>
      </TabloKutusu>
      <p className="mt-2 text-sm text-soluk">* Yönetmeliğin 2026 değişikliğine göre (RG 6.3.2026): yazılı sınava kontenjanın en fazla {d.oncelikliDoktora.onKat} katı aday çağrılır, yazılı sınavdan {d.oncelikliDoktora.yaziliBaraj} altı başarısız sayılır.</p>
      <div className="yazi px-0! py-0!">
        <h2>Asgari şartlar</h2>
        <ul>
          <li>ALES&apos;ten en az <strong>{OE.md6.alesEnAz}</strong>, YÖK&apos;ün kabul ettiği merkezi yabancı dil sınavından en az <strong>{OE.md6.yabanciDilEnAz}</strong> (md. 6/1).</li>
          <li>Yabancı dil kadrolarında yabancı dilden en az <strong>{OE.md6.yabanciDilDilKadrolari}</strong> (md. 6/4).</li>
          <li>Meslek yüksekokullarında (md. 6/4 kapsamı dışında) yabancı dil şartı aranmaz (md. 14/2).</li>
          <li>Doktora, tıpta/diş hekimliğinde/eczacılıkta/veteriner hekimlikte uzmanlık ya da sanatta yeterliği tamamlayanlarda ve daha önce öğretim elemanı kadrosunda çalışmış olanlarda ALES aranmaz (md. 14/1); bu adayların ALES puanı {OE.md6.muafiyetteAlesKabul} sayılır (md. 6/1).</li>
          <li>Senatolar ALES ve yabancı dil için daha yüksek asgari puan belirleyebilir (md. 6/2).</li>
          <li>Araştırma görevlisi başvurularındaki 35 yaş sınırı 2019 değişikliğiyle kaldırıldı. Devlet üniversitelerinde Arş. Gör. için tezli yüksek lisans, doktora ya da sanatta yeterlik öğrencisi olmak gerekir (md. 7/1).</li>
        </ul>
        <p>Sürecin tamamı için <Link href="/rehber/arastirma-gorevlisi-alimi/">araştırma görevlisi alımı</Link> yazısına bak.</p>
      </div>
      <AdSlot yer="icerik" />
      <Kaynak><ul>
        <li>{KAYNAK.yonetmelik}: RG 9.11.2018/30590, md. 6, 7, 10, 11, 12, 14, 15.</li>
        <li>Not dönüşümü: YÖK, <DisBaglanti href="https://oyp.yok.gov.tr/Documents/Anasayfa/4lukSistem.pdf">4&apos;lük Sistemdeki Notların 100&apos;lük Sistemdeki Karşılıkları</DisBaglanti> ve <DisBaglanti href="https://oyp.yok.gov.tr/Documents/Anasayfa/5likSistem.pdf">5&apos;lik sistem tablosu</DisBaglanti> (PDF; değerler bu sitede yer almaz).</li>
        <li>Değişiklikler: RG 3.10.2019/30907 (md. 7), RG 6.3.2026/33188 (md. 15/3). Yönetmeliğin tam güncel (konsolide) metni bulunamadı; md. 15/2&apos;yi ekleyen değişiklik elimizde değil, başka değişiklik olup olmadığı doğrulanamadı.</li>
        <li>{KAYNAK.luYonetmelik}, md. 16/7 (RG 6.3.2026/33188): öncelikli alanlardaki doktora öğrencisi seçimi Türk vatandaşları için bu sayfadaki yönetmeliğe göre yapılır.</li>
      </ul></Kaynak>
    </article>
  );
}
