import Link from "next/link";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Hakkında ve kaynaklar – Lisansüstü Yolu", "Lisansüstü Yolu'nun amacı, dayandığı resmî kaynaklar ve bilgilerin nasıl denetlendiği.", "/hakkinda/");
export default function Sayfa() {
  return <article className="yazi"><p className="ust">Künye</p><h1>Hakkında</h1>
    <p>Lisansüstü Yolu, ALES&apos;e girecek ve yüksek lisans ya da doktora başvurusu hazırlayan adayların dağınık resmî belgeler arasında kaybolmaması için hazırlanıyor. Üyelik istemez; girdiğin bilgiler yalnızca senin cihazında durur.</p>
    <h2>Kimin için?</h2>
    <p>ALES&apos;e hazırlanan adaylar, lisansüstü başvurusu planlayan mezunlar ve onlara yol gösteren akademisyenler için.</p>
    <h2>Resmî bir kurum değiliz</h2>
    <p>Lisansüstü Yolu bağımsız bir bilgilendirme sitesidir; ÖSYM, YÖK veya herhangi bir üniversiteyle resmî bağı yoktur. Ayrıntı için <Link href="/kullanim-kosullari/">kullanım koşullarına</Link> bak.</p>
    <h2>Bilgiler nereden geliyor?</h2>
    <p>Yalnızca resmî belgelerden: ÖSYM&apos;nin ALES kılavuzları ve sayısal bilgi belgeleri ile Resmî Gazete&apos;de yayımlanan lisansüstü eğitim yönetmelikleri. Başka sitelerin derlemeleri kullanılmaz. Her bölüm açıldığında dayandığı belgenin adı ve tarihi o bölümde yazılır.</p>
    <h2>Nasıl kontrol ediliyor?</h2>
    <p>Belgelerden okunan her sayı otomatik denetimlerden geçer ve aynı belgeyi farklı bir yöntemle okuyan ikinci bir program tarafından yeniden okunur. İki okuma birebir tutmadıkça bilgi yayımlanmaz. Belgede bulunmayan bilgi tahmin edilmez, çizgiyle gösterilir.</p>
    <h2>Hata görürsen</h2>
    <p>Yanlış görünen bir bilgiyi kaynağıyla birlikte <Link href="/iletisim/">İletişim</Link> sayfasından bildirebilirsin. Bildirim asıl belgeyle karşılaştırılır; hata doğrulanırsa düzeltilir.</p></article>;
}
