import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Kaynak } from "@/components/Kaynak";
import { Kirinti } from "@/components/Kirinti";
import { LisansustuHesap } from "@/components/LisansustuHesap";
import { JsGerekli } from "@/components/JsGerekli";
import { KAYNAK, LU } from "@/lib/ales";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Lisansüstü başvuru puanı hesapla – Lisansüstü Yolu", "Yüksek lisans ve doktora başvurusunda ALES, lisans notu, yabancı dil ve mülakatı ilandaki oranlarla topla; ALES oranı en az %50.", "/lisansustu-puani/");

export default function Sayfa() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <Kirinti yol={[["Lisansüstü puanı", "/lisansustu-puani/"]]} />
      <p className="ust">Hesaplayıcı</p>
      <h1 className="mt-2 mb-4 text-4xl font-semibold">Lisansüstü başvuru puanı</h1>
      <p className="mb-6 max-w-2xl text-lg text-soluk">
        Yüksek lisans ve doktora başvurularında puanı üniversite hesaplar ve oranlarını ilanda duyurur. Sabit bir formül yok: ALES&apos;in oranı en az %{LU.alesAgirligiEnAzYuzde} olmak zorunda, gerisini üniversite belirler. İlandaki oranları gir, puanını gör.
      </p>
      <JsGerekli arac="Lisansüstü puan hesaplayıcısı" />
      <LisansustuHesap veri={{ alesAgirligiEnAz: LU.alesAgirligiEnAzYuzde, yuksekLisans: LU.yuksekLisansVeDoktora, lisanslaDoktora: LU.lisanslaDoktora }} />
      <div className="yazi px-0! py-0!">
        <h2>Bu hesap neye dayanıyor?</h2>
        <ul>
          <li>Üniversiteler lisansüstü öğrenci seçiminde ALES puanının <strong>%{LU.alesAgirligiEnAzYuzde}&apos;den az olmamak</strong> koşuluyla ne kadar ağırlıkla değerlendirileceğini adaylara duyurur (kılavuz md. 1.7; Lisansüstü Eğitim ve Öğretim Yönetmeliği md. 5/3, 16/3, 25/4). Lisans notu, yabancı dil, mülakat gibi diğer bileşenler ve oranları ilanda yazar; burada örnek oran vermiyoruz.</li>
          <li>Üniversite yalnızca bu puanları kullanabileceği gibi, onları ön eleme için ya da kendi yapacağı sınavın bir parçası olarak da kullanabilir (kılavuz md. 1.7). İlanda böyle bir aşama varsa sonuç bu tek toplamdan farklı oluşur.</li>
          <li>ALES&apos;ten programın puan türünde en az <strong>{LU.yuksekLisansVeDoktora}</strong>, lisans diplomasıyla doktorada en az <strong>{LU.lisanslaDoktora}</strong> gerekir; senatolar daha yüksek puan isteyebilir, tezsiz yüksek lisansta ALES istemeyebilir ya da daha düşük puan belirleyebilir (kılavuz md. 1.7). Bütün durumlar için <Link href="/asgari-puanlar/">asgari puanlar</Link> sayfasına bak.</li>
          <li>Hangi puan türünün (sayısal, sözel, eşit ağırlık) geçerli olduğunu program belirler: <Link href="/rehber/ales-puan-turleri/">ALES puan türleri</Link> yazısı.</li>
        </ul>
        <p>Bu sayfadaki kurallar ÖSYM&apos;nin ALES kılavuzuna (md. 1.7) ve Lisansüstü Eğitim ve Öğretim Yönetmeliğine (md. 5, 16, 25) dayanır; iki belge bu kurallarda aynı. Programın kabul koşullarını, oranları ve ek şartları üniversitenin ilanı belirler; başvurmadan önce ilanı oku.</p>
      </div>
      <AdSlot yer="icerik" />
      <Kaynak><ul><li>{KAYNAK.kilavuz}, md. 1.7.</li><li>{KAYNAK.luYonetmelik}, md. 5/3, 5/4, 16/1, 16/3, 25/4.</li></ul></Kaynak>
    </article>
  );
}
