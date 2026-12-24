import Link from "next/link";
import { YaziKabugu } from "@/components/YaziKabugu";
import { KAYNAK, LU } from "@/lib/ales";
import { pageMeta } from "@/lib/site";

const SLUG = "lisansustu-ales-sarti";
export const metadata = pageMeta("Yüksek lisans ve doktora için ALES şartı: kaç puan gerekir? – Lisansüstü Yolu",
  "ÖSYM kılavuzuna göre yüksek lisans ve doktora için en az 55, lisansla doktora için 80 ALES; tezsiz yüksek lisans, sanatta yeterlik, temel tıp bilimleri ve ALES aranmayan durumlar.", `/rehber/${SLUG}/`);

export default function Sayfa() {
  return (
    <YaziKabugu slug={SLUG} kaynak={<ul>
      <li>{KAYNAK.kilavuz}, md. 1.1, 1.7, 1.8 ve 1.9 (üç oturumun kılavuzunda aynı).</li>
      <li>Lisansüstü Eğitim ve Öğretim Yönetmeliği ile karşılaştırma henüz yapılmadı; bu yazı kılavuza dayanır.</li></ul>}>
      <p className="kagit border-l-4! border-l-vurgu! px-4 py-3">Bu yazıdaki puanlar ÖSYM 2026-ALES kılavuzu md. 1.7&apos;ye göre en düşük sınırlardır. <strong>Senatolar daha yüksek puan isteyebilir; kesin şart için üniversitenin ilanına bak.</strong></p>

      <h2>Temel kural: 55 ve 80</h2>
      <p>Senatoların ALES istemediği tezsiz yüksek lisans programları dışında lisansüstü programlara öğrenci seçiminde ALES sonuçları kullanılır. Aday, başvurduğu programın puan türünde:</p>
      <ul>
        <li>yüksek lisansa ve yüksek lisans derecesiyle doktoraya başvurmak için en az <strong>{LU.yuksekLisansVeDoktora}</strong>,</li>
        <li>lisans diplomasıyla doktoraya başvurmak için en az <strong>{LU.lisanslaDoktora}</strong> almış olmalıdır.</li>
      </ul>
      <p>Puan türü (sayısal, sözel ya da eşit ağırlık) programın ilanında yazar. Tezsiz yüksek lisans programları için senatolar {LU.yuksekLisansVeDoktora}&apos;ten düşük bir puan belirleyebilir ya da ALES istemeyebilir.</p>

      <h2>Üniversiteler ALES&apos;i nasıl kullanır?</h2>
      <p>Senatolar bu sınırların üstünde puan isteyebilir. Öğrenci seçiminde ALES&apos;e en az <strong>%{LU.alesAgirligiEnAzYuzde}</strong> ağırlık verilir ve bu ağırlık adaylara duyurulur. Kurumlar yalnızca ALES puanıyla seçim yapabilir, ALES&apos;i ön eleme için kullanabilir ya da kendi yaptıkları sınavın bir parçası sayabilir.</p>

      <h2>ALES aranmayan ya da farklı şart olan durumlar</h2>
      <h3>Doktora ve uzmanlık mezunları</h3>
      <p>Doktora, sanatta yeterlik ya da tıpta, diş hekimliğinde, veteriner hekimliğinde veya eczacılıkta uzmanlık mezunlarından yüksek lisans ve doktora başvurularında ALES istenmez. Bu adaylar için senato, {LU.uzmanlikMezunuSenatoAraligi[0]}&apos;ten düşük ve {LU.uzmanlikMezunuSenatoAraligi[1]}&apos;ten yüksek olmamak üzere bir ALES puanı belirleyip ilanda duyurur.</p>
      <h3>Konservatuvar ve güzel sanatlar</h3>
      <p>Konservatuvar programları ile güzel sanatlar fakültelerinin yalnızca özel yetenek sınavıyla öğrenci alan programlarının enstitülerdeki anasanat ve anabilim dallarına <strong>yüksek lisans</strong> başvurusunda ALES aranmaz. Aynı dallarda <strong>doktora</strong> başvurusunda senato kararıyla ALES istenebilir; istenirse taban puanı senato belirler.</p>
      <h3>Sanatta yeterlik</h3>
      <p>Güzel sanatlar fakültesi, konservatuvar ya da diğer fakültelerin eşdeğer programlarından mezun olanlardan ALES aranmaz. Diğer programlardan mezun olanlar ALES <strong>sözel</strong> puan türünde; yüksek lisans derecesiyle başvuruyorsa en az {LU.sanattaYeterlikSozel.yuksekLisansla}, lisans derecesiyle başvuruyorsa en az {LU.sanattaYeterlikSozel.lisansla} olmak üzere senatonun belirlediği puana sahip olmalıdır.</p>
      <h3>Temel tıp bilimlerinde doktora</h3>
      <ul>
        <li><strong>Tıp fakültesi mezunları:</strong> lisans diploması ve senatonun belirleyeceği, en az {LU.temelTipDoktora.tusTemelTip} olan TUS temel tıp puanı ya da en az {LU.temelTipDoktora.alesSayisal} olan ALES sayısal puanı.</li>
        <li><strong>Tıp fakültesi mezunu olmayanlar:</strong> yüksek lisans diploması (diş hekimliği ve veteriner fakültesi mezunlarında lisans diploması) ve en az {LU.temelTipDoktora.alesSayisal} olan ALES sayısal puanı.</li>
      </ul>

      <h2>Yurt dışında lisansüstü ve burslar</h2>
      <p>Yükseköğretim kurumlarının öğretim elemanı ihtiyacı için yurt dışına lisansüstü öğrenime gönderilecek adayların seçiminde de ALES kullanılır; bu yolla gitmek isteyenlerin sınava girmesi zorunludur. Kendi imkânıyla, mecburi hizmet yükümlülüğü olmadan yurt dışında okuyacaklar için böyle bir zorunluluk yoktur. Bazı kamu kurumları yurt dışı lisansüstü burslarında ALES sonuçlarını kullanır.</p>

      <h2>Puanın geçerli olması</h2>
      <p>Başvurduğun gün puanının geçerli olması gerekir. ALES sonuçları açıklandığı tarihten itibaren 5 yıl geçerlidir; kendi puanın için <Link href="/gecerlilik-suresi/">geçerlilik süresini hesapla</Link>. Bütün asgari puanları tek tabloda <Link href="/asgari-puanlar/">asgari puanlar</Link> sayfasında görebilirsin.</p>
    </YaziKabugu>
  );
}
