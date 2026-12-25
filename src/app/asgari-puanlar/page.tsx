import { TabloKutusu } from "@/components/TabloKutusu";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Kaynak } from "@/components/Kaynak";
import { Kirinti } from "@/components/Kirinti";
import { KAYNAK, LU, LUY, OE } from "@/lib/ales";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ALES asgari puanları – Lisansüstü Yolu", "Yüksek lisans için 55, lisansla doktora için 80, araştırma görevlisi ve öğretim görevlisi için 70: ALES asgari puanları kaynaklarıyla.", "/asgari-puanlar/");

type Satir = [durum: string, puan: string, tur: string, kaynak: string];

export default function Sayfa() {
  const lu: Satir[] = [
    ["Yüksek lisans (tezli) ve yüksek lisansla doktora", `${LU.yuksekLisansVeDoktora}`, "Programın puan türü", "md. 1.7; Y. md. 5/1, 16/1‑a"],
    [`Lisans diplomasıyla doktora (lisans not ortalaması 4 üzerinden en az ${LUY.doktoraLisanslaGnoEnAz4luk})`, `${LU.lisanslaDoktora}`, "Programın puan türü", "md. 1.7; Y. md. 16/1‑c"],
    ["Tezsiz yüksek lisans", `Senato ALES istemeyebilir; isterse ${LU.yuksekLisansVeDoktora}'ten düşük belirleyebilir`, "—", "md. 1.7; Y. md. 5/2"],
    ["Doktora, sanatta yeterlik ya da tıpta, diş hekimliğinde, veteriner hekimliğinde, eczacılıkta uzmanlık mezunlarının yüksek lisans ve doktora başvurusu", `ALES aranmaz; puanı senato ${LU.uzmanlikMezunuSenatoAraligi[0]}–${LU.uzmanlikMezunuSenatoAraligi[1]} arasında belirler`, "—", "md. 1.7; Y. md. 5/5, 16/1‑a"],
    ["Sanatta yeterlik, yüksek lisans derecesiyle (güzel sanatlar ve konservatuvar mezunu olmayanlar)", `${LU.sanattaYeterlikSozel.yuksekLisansla}`, "Sözel", "md. 1.7; Y. md. 25/1"],
    ["Sanatta yeterlik, lisans derecesiyle (aynı durum)", `${LU.sanattaYeterlikSozel.lisansla}`, "Sözel", "md. 1.7; Y. md. 25/1, 25/2"],
    ["Sanatta yeterlik: güzel sanatlar fakültesi, konservatuvar ve eşdeğer program mezunları", "ALES aranmaz", "—", "md. 1.7; Y. md. 25/1"],
    ["Konservatuvar ve yalnız özel yetenekle öğrenci alan güzel sanatlar programlarının anasanat/anabilim dallarında yüksek lisans", "ALES aranmaz", "—", "md. 1.7; Y. md. 5/1‑a"],
    ["Aynı dallarda doktora", "Senato kararıyla aranabilir; taban puanı senato belirler", "—", "md. 1.7; Y. md. 16/4"],
    ["Temel tıp bilimlerinde doktora, tıp fakültesi mezunları", `TUS temel tıp puanı en az ${LU.temelTipDoktora.tusTemelTip} ya da ALES en az ${LU.temelTipDoktora.alesSayisal}`, "Sayısal", "md. 1.7; Y. md. 16/6"],
    ["Temel tıp bilimlerinde doktora, tıp fakültesi mezunu olmayanlar (yüksek lisans; diş hekimliği ve veteriner mezunlarında lisans)", `${LU.temelTipDoktora.alesSayisal}`, "Sayısal", "md. 1.7; Y. md. 16/6"],
  ];
  const kadro: Satir[] = [
    ["Araştırma görevlisi ve öğretim görevlisi kadroları", `${OE.md6.alesEnAz}`, "Alanındaki puan türü", "Yönetmelik md. 5, 6; kılavuz md. 1.6"],
    ["Merkezi sınav muafiyeti olanlar (doktora, uzmanlık, sanatta yeterlik tamamlayanlar; öğretim elemanı kadrosunda çalışmış olanlar)", `ALES aranmaz; değerlendirmede ${OE.md6.muafiyetteAlesKabul} sayılır`, "—", "Yönetmelik md. 6/1, 14/1"],
  ];
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <Kirinti yol={[["Asgari puanlar", "/asgari-puanlar/"]]} />
      <p className="ust">Şartlar</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">ALES asgari puanları</h1>
      <p className="max-w-2xl text-lg text-soluk">Bu puanlar en düşük sınırlardır. <strong className="text-metin">Senatolar daha yüksek puan isteyebilir; kesin şart için üniversitenin ilanına bak.</strong></p>
      <Bolum baslik="Lisansüstü programlar" alt={`ÖSYM 2026-ALES kılavuzu md. 1.7 ve Lisansüstü Eğitim ve Öğretim Yönetmeliği (Y.) md. 5, 16, 25'e göre; iki belge bu eşiklerde aynı. Doktora ve sanatta yeterlikte yabancı dilden de en az ${LUY.doktoraYabanciDilEnAz} istenir (Y. md. 16/5, 25/3). Üniversiteler değerlendirmede ALES'e en az %${LU.alesAgirligiEnAzYuzde} ağırlık verir ve bu ağırlığı ilanda duyurur.`} satirlar={lu} />
      <Bolum baslik="Akademik kadrolar" alt="Araştırma görevlisi ve öğretim görevlisi alımlarında." satirlar={kadro} />
      <p className="mt-4 text-soluk">Kadro alımlarında yabancı dilden en az {OE.md6.yabanciDilEnAz} (yabancı dil kadrolarında {OE.md6.yabanciDilDilKadrolari}) de istenir. Puanların nasıl birleştiğini <Link className="font-medium text-marka underline decoration-vurgu underline-offset-4" href="/kadro-puani/">kadro puanı hesaplayıcısında</Link> görebilirsin; lisansüstü şartlarının ayrıntısı <Link className="font-medium text-marka underline decoration-vurgu underline-offset-4" href="/rehber/lisansustu-ales-sarti/">bu yazıda</Link>.</p>
      <AdSlot yer="icerik" />
      <Kaynak><ul>
        <li>{KAYNAK.kilavuz} md. 1.6 ve 1.7 (üç oturumun kılavuzunda aynı).</li>
        <li>{KAYNAK.yonetmelikKisa} md. 5, 6, 14.</li>
        <li>{KAYNAK.luYonetmelik} md. 5/1, 5/2, 5/3, 5/5, 16/1, 16/3–16/6, 25/1–25/4. Bu eşikler kılavuz md. 1.7 ile birebir aynı.</li>
      </ul></Kaynak>
    </article>
  );
}

function Bolum({ baslik, alt, satirlar }: { baslik: string; alt: string; satirlar: Satir[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">{baslik}</h2>
      <p className="mt-1 mb-3 text-soluk">{alt}</p>
      <TabloKutusu ad={`${baslik} asgari puan tablosu`}>
        <table className="w-full border-collapse text-left sm:min-w-[36rem]">
          <thead className="max-sm:sr-only"><tr className="border-b-2 border-metin text-sm text-soluk"><th scope="col" className="py-2 pr-3 sm:w-[44%]">Durum</th><th scope="col" className="py-2 pr-3">Asgari ALES</th><th scope="col" className="py-2 pr-3">Puan türü</th><th scope="col" className="py-2 sm:w-44">Kaynak</th></tr></thead>
          <tbody>{satirlar.map(([d, p, t, k]) => (
            <tr key={d} className="border-b border-cizgi align-baseline max-sm:block max-sm:py-3">
              <th scope="row" className="py-3 pr-3 font-normal max-sm:block max-sm:p-0 max-sm:font-semibold">{d}</th>
              <td className={`py-3 pr-3 max-sm:block max-sm:p-0 max-sm:pt-1 ${/^\d+$/.test(p) ? "rakam font-serif text-2xl font-semibold" : "text-sm"}`}>{p}</td>
              <td className="py-3 pr-3 text-sm max-sm:block max-sm:p-0 max-sm:pt-1"><span className="text-soluk sm:hidden">Puan türü: </span>{t}</td><td className="py-3 text-sm text-soluk max-sm:block max-sm:p-0 max-sm:pt-1"><span className="sm:hidden">Kaynak: </span>{k}</td>
            </tr>))}</tbody>
        </table>
      </TabloKutusu>
    </section>
  );
}
