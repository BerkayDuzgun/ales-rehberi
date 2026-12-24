import { TabloKutusu } from "@/components/TabloKutusu";
import { NetHesap } from "@/components/NetHesap";
import { YaziKabugu } from "@/components/YaziKabugu";
import { AGIRLIK, ALES, KAYNAK, PUAN_TURU_AD, type PuanTuru } from "@/lib/ales";
import { sayiYaz } from "@/lib/bicim";
import { pageMeta } from "@/lib/site";

const SLUG = "ales-puani-nasil-hesaplanir";
export const metadata = pageMeta("ALES puanı nasıl hesaplanır? Formül ve ağırlıklar – Lisansüstü Yolu",
  "ALES'te ham puan, standart puan, sayısal-sözel-eşit ağırlık katsayıları ve 100'lük dönüşüm formülü ÖSYM kılavuzundan; netten kesin puan neden hesaplanamaz.", `/rehber/${SLUG}/`);

export default function Sayfa() {
  const s = ALES.sinav, sp = ALES.puanlama.standartPuan;
  return (
    <YaziKabugu slug={SLUG} kaynak={<ul><li>{KAYNAK.kilavuz}, md. 1.3, 3.1, 3.9 ve 3.10 (üç oturumun kılavuzunda aynı).</li></ul>}>
      <p>ALES puanı dört adımda oluşur: önce her testin neti, sonra bu netin o oturumdaki adaylara göre standart puanı, sonra iki standart puanın ağırlıklı toplamı, en sonda da bu toplamın 100&apos;lük ölçeğe çevrilmesi. Aşağıda her adımı kılavuzdaki tanımıyla anlatıyoruz.</p>

      <h2>1. Ham puan (net)</h2>
      <p>Sınavda {s.testler.sayisal} soruluk sayısal ve {s.testler.sozel} soruluk sözel test vardır; cevaplama süresi {s.sureDakika} dakikadır. Her test için doğru cevap sayısından yanlış cevap sayısının dörtte biri çıkarılır: <strong>ham puan = doğru − yanlış ÷ 4</strong>. Boş bırakılan soru puanı etkilemez.</p>
      <NetHesap soru={s.testler} />

      <h2>2. Standart puan</h2>
      <p>Her testte, o oturuma giren adayların ham puanlarının ortalaması ve standart sapması hesaplanır. Adayın ham puanı, <strong>ortalaması {sp.ortalama}, standart sapması {sp.standartSapma}</strong> olan standart puana (SP) çevrilir. Yani o testte ortalama kadar net yapan adayın standart puanı {sp.ortalama}&apos;dir; ortalamanın bir standart sapma üstünde olanınki {sp.ortalama + sp.standartSapma}.</p>
      <p>Bu yüzden aynı net, farklı oturumlarda farklı standart puana karşılık gelebilir: sınav zor geçtiyse ortalama düşer ve aynı net daha yüksek standart puan getirir.</p>

      <h2>3. Ağırlıklı puan</h2>
      <p>Sayısal ve sözel standart puanlar üç farklı oranla toplanır ve her aday için üç ağırlıklı puan (AP) çıkar:</p>
      <TabloKutusu ad="Puan türü ağırlıkları">
        <table className="mb-4 w-full border-collapse text-left">
          <thead><tr className="border-b-2 border-metin text-sm text-soluk"><th scope="col" className="py-2 pr-3">Puan türü</th><th scope="col" className="py-2 pr-3">Sayısal test</th><th scope="col" className="py-2">Sözel test</th></tr></thead>
          <tbody>{(Object.keys(AGIRLIK) as PuanTuru[]).map((k) => (
            <tr key={k} className="border-b border-cizgi"><th scope="row" className="py-2 pr-3 font-semibold">ALES {PUAN_TURU_AD[k]}</th>
              <td className="rakam py-2 pr-3">{sayiYaz(AGIRLIK[k].sayisal)}</td><td className="rakam py-2">{sayiYaz(AGIRLIK[k].sozel)}</td></tr>))}</tbody>
        </table>
      </TabloKutusu>
      <p>Örneğin sayısal standart puanı 60, sözel standart puanı 50 olan adayın sayısal ağırlıklı puanı {sayiYaz(AGIRLIK.SAY.sayisal)} × 60 + {sayiYaz(AGIRLIK.SAY.sozel)} × 50 = {sayiYaz(AGIRLIK.SAY.sayisal * 60 + AGIRLIK.SAY.sozel * 50)} olur. Hangi puan türünün kullanılacağını başvurduğun program ya da kadro belirler.</p>

      <h2>4. 100&apos;lük ALES puanı</h2>
      <p>Ağırlıklı puan şu formülle 100 üzerinden puana çevrilir:</p>
      <p className="kagit px-4 py-3 text-center font-serif text-xl">ALES = 70 + 30 × [2(AP − X) − S] ÷ [2(B − X) − S]</p>
      <ul>
        <li><strong>AP</strong>: adayın ağırlıklı puanı</li>
        <li><strong>X</strong>: o oturumda ağırlıklı puanların ortalaması</li>
        <li><strong>S</strong>: ağırlıklı puanların standart sapması</li>
        <li><strong>B</strong>: ağırlıklı puanların en büyüğü</li>
      </ul>
      <p>Formülden iki şey okunur:</p>
      <ul>
        <li>O puan türünde en yüksek ağırlıklı puanı alan aday (AP = B) <strong>100</strong> alır.</li>
        <li>Ağırlıklı puanı ortalamanın yarım standart sapma üstünde olan aday (AP = X + S ÷ 2) <strong>70</strong> alır. Akademik kadrolar için istenen 70, bu yüzden ortalamanın üstünde bir ağırlıklı puan gerektirir.</li>
      </ul>
      <p>Sınavdan sonra iptal edilen sorular değerlendirme dışı bırakılır ve kalan soruların puan değeri yeniden belirlenir; cevabı değişen sorularda güncellenmiş cevap anahtarı kullanılır.</p>

      <h2>Netten kesin ALES puanı neden hesaplanamaz?</h2>
      <p>Standart puan için her testin oturumdaki ortalaması ve standart sapması, 100&apos;lük dönüşüm için de ağırlıklı puanların ortalaması, standart sapması ve en büyüğü gerekir. Bu sayılar kılavuzda yer almaz; kılavuza göre sonuçlarda yalnızca adayın doğru ve yanlış sayıları, ALES puanları ve başarı sıraları bulunur. Bu yüzden bu sitede netten ALES puanı hesaplamıyoruz: yapılacak her hesap bilinmeyen sayılar için tahmin içerir. Gerçek puanın ÖSYM&apos;nin sonuç sayfasında yazar.</p>
    </YaziKabugu>
  );
}
