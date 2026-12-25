import Link from "next/link";
import { SITE, pageMeta } from "@/lib/site";
import { DisBaglanti } from "@/components/DisBaglanti";
export const metadata = pageMeta("İletişim ve hata bildirimi – Lisansüstü Yolu", "Lisansüstü Yolu'nda gördüğün bir hatayı veya önerini bildir.", "/iletisim/");
export default function Sayfa() {
  return <article className="yazi"><p className="ust">Hata bildirimi</p><h1>İletişim</h1>
    <p>Bir bilgi yanlış görünüyorsa, önerin varsa ya da gizlilikle ilgili bir isteğin olursa bize yazabilirsin.</p>
    <div className="kagit mb-4 p-4">
      <p className="mb-1 text-sm text-soluk">E-posta</p>
      {SITE.email
        ? <p className="mb-0 text-lg"><a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Lisansüstü Yolu")}`} className="break-all">{SITE.email}</a></p>
        : <p className="mb-0">İletişim adresi henüz tanımlanmadı.</p>}
    </div>
    <h2>Ne yazmalısın?</h2>
    <ul><li>Hatayı gördüğün sayfanın adresi</li>
      <li>Sitede gördüğün bilgi ve doğru olduğunu düşündüğün bilgi</li>
      <li>Doğru bilginin geçtiği resmî kaynak: belgenin adı, tarihi ve sayfası</li></ul>
    <p>Böylece bildirimi kaynakla doğrudan karşılaştırabiliriz. Bilgilerin nasıl hazırlandığını <Link href="/hakkinda/">Hakkında</Link> sayfasında anlatıyoruz.</p>
    <h2>Bize gönderme</h2>
    <p>Sınav başvurusu, şifre, sonuç belgesi ve itiraz işlemleri için doğrudan <DisBaglanti href="https://www.osym.gov.tr">ÖSYM</DisBaglanti> ile, lisansüstü başvuru ve kabul işlemleri için ilgili üniversiteyle iletişime geçmelisin; bu konularda yardım edemeyiz. Bize T.C. kimlik numarası, ÖSYM şifresi veya sonuç belgesi gönderme.</p></article>;
}
