import Link from "next/link";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Hakkında ve kaynaklar – Lisansüstü Yolu", "Lisansüstü Yolu'nun amacı, dayandığı resmî kaynaklar ve bilgilerin nasıl denetlendiği.", "/hakkinda/");
export default function Sayfa() {
  return <article className="yazi"><p className="ust">Künye</p><h1>Hakkında</h1>
    <p>Lisansüstü Yolu, ALES&apos;e girecek ve yüksek lisans ya da doktora başvurusu hazırlayan adayların dağınık resmî belgeler arasında kaybolmaması için hazırlandı. Üyelik istemez; girdiğin bilgiler yalnızca senin cihazında durur.</p>
    <h2>Kimin için?</h2>
    <p>ALES&apos;e hazırlanan adaylar, lisansüstü başvurusu planlayan mezunlar ve onlara yol gösteren akademisyenler için.</p>
    <h2>Resmî bir kurum değiliz</h2>
    <p>Lisansüstü Yolu bağımsız bir bilgilendirme sitesidir; ÖSYM, YÖK veya herhangi bir üniversiteyle resmî bağı yoktur. Ayrıntı için <Link href="/kullanim-kosullari/">kullanım koşullarına</Link> bak.</p>
    <h2>Bilgiler nereden geliyor?</h2>
    <p>Yalnızca resmî belgelerden; başka sitelerin derlemeleri kullanılmaz:</p>
    <p>Her belgenin yayım tarihi, belgenin kendisinde ya da kurumun sayfasında yazıyorsa verilir; yazmıyorsa &quot;—&quot; ile gösterilir.</p>
    <ul><li>ÖSYM 2026-ALES/1, ALES/2 ve ALES/3 başvuru kılavuzları (yayım tarihi: —): sınav kuralları, puan hesabı, geçerlilik, lisansüstü asgari puanlar.</li>
      <li>YÖK, 4&apos;lük ve 5&apos;lik sistemdeki notların 100&apos;lük karşılıkları tabloları (yayım tarihi: —): not dönüşümü bağlantıları.</li>
      <li>Öğretim Üyesi Dışındaki Öğretim Elemanı Kadrolarına Yapılacak Atamalarda Uygulanacak Merkezi Sınav ile Giriş Sınavlarına İlişkin Usul ve Esaslar Hakkında Yönetmelik (Resmî Gazete&apos;de yayım tarihi 9.11.2018) ile 3.10.2019 ve 6.3.2026 tarihli Resmî Gazete&apos;de yayımlanan değişiklikleri. Yönetmeliğin resmî güncel (konsolide) metni bulunamadı; başka değişiklik olup olmadığı doğrulanamadı.</li>
      <li>Lisansüstü Eğitim ve Öğretim Yönetmeliği, mevzuat.gov.tr konsolide metin (yayım tarihi: —; son değişiklik Resmî Gazete 6.3.2026): md. 5, 16 ve 25&apos;teki eşikler kılavuzla karşılaştırılır, tutmazsa bilgi yayımlanmaz.</li>
      <li>ÖSYM sınav takvimi (yayım tarihi: —; 24.12.2026&apos;da okundu): 2027 tarihleri.</li></ul>
    <p>Her sayfanın sonunda dayandığı belge ve madde yazılıdır.</p>
    <h2>Ne yok?</h2>
    <p>ALES oturumlarının ortalaması ve standart sapması kılavuzda ve sonuçlarda yer almadığı için netten ALES puanı hesaplamıyoruz. Üniversitelerin program bazında istediği puanlar için toplu bir resmî kaynak olmadığından onları da göstermiyoruz; her programın şartı kendi ilanında yazar.</p>
    <h2>Nasıl kontrol ediliyor?</h2>
    <p>Belgelerden okunan her sayı otomatik denetimlerden geçer ve aynı belgeyi farklı bir yöntemle okuyan ikinci bir program tarafından yeniden okunur. İki okuma birebir tutmadıkça bilgi yayımlanmaz. Belgede bulunmayan bilgi tahmin edilmez, çizgiyle gösterilir.</p>
    <h2>Hata görürsen</h2>
    <p>Yanlış görünen bir bilgiyi kaynağıyla birlikte <Link href="/iletisim/">İletişim</Link> sayfasından bildirebilirsin. Bildirim asıl belgeyle karşılaştırılır; hata doğrulanırsa düzeltilir.</p></article>;
}
