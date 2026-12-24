import Link from "next/link";
import { YaziKabugu } from "@/components/YaziKabugu";
import { ALES, KAYNAK } from "@/lib/ales";
import { pageMeta } from "@/lib/site";

const SLUG = "ales-basvurusu-ve-sinav-gunu";
export const metadata = pageMeta("ALES başvurusu nasıl yapılır? Ücret, geç başvuru ve sınav günü kuralları – Lisansüstü Yolu",
  "ALES başvurusu e-Devlet ya da başvuru merkezinden; ücret ödeme süresi, %50 artırımlı geç başvuru, sınava giriş belgesi, geçerli kimlikler, saat 10.00 kuralı ve salondan çıkış süreleri.", `/rehber/${SLUG}/`);

export default function Sayfa() {
  const s = ALES.sinav;
  return (
    <YaziKabugu slug={SLUG} kaynak={<ul><li>{KAYNAK.kilavuz}: kapak bilgileri, md. 1.2, 1.4, 2.1, 3.2, 3.4, 3.10 ve 4.5 (2026 kılavuzları; 2027 kılavuzu yayımlanınca kurallar değişebilir).</li></ul>}>
      <p>Aşağıdaki kurallar 2026 ALES kılavuzlarından alınmıştır. 2027 kılavuzu yayımlanınca ayrıntılar değişebilir; başvurmadan önce o oturumun kılavuzunu oku. 2027 tarihleri <Link href="/takvim/">takvim sayfasında</Link>.</p>

      <h2>Kimler girebilir?</h2>
      <p>Bir lisans programından mezun olabilecek durumda olanlar, lisans mezunları ve denklik belgesi almış olmak koşuluyla yurt dışında lisans eğitimi görmüş olanlar. Sınav 81 il merkezinde yapılır; 2026&apos;da Lefkoşa ve Bişkek&apos;te yalnızca ALES/1 yapıldı.</p>

      <h2>Başvuru</h2>
      <ul>
        <li><strong>Fotoğraflı T.C. kimlik kartın varsa</strong> başvuru merkezine gitmeden e-Devlet şifrenle ÖSYM Aday İşlemleri Sistemi&apos;ne (ais.osym.gov.tr) ya da ÖSYM&apos;nin mobil uygulamasına girip başvurabilirsin. İstersen bir başvuru merkezinden de başvurabilirsin.</li>
        <li><strong>Kimlik kartın yoksa ya da kartında fotoğraf yoksa</strong> sistemde geçerli bir fotoğrafın (kimlik kartı fotoğrafı ya da son 50 ayda başvuru merkezinde çekilmiş, reddedilmemiş fotoğraf) varsa yine internetten başvurabilirsin; yoksa başvuru merkezine gitmen gerekir.</li>
        <li>Bilgilerini sisteme girmek tek başına yetmez: <strong>sınav ücretini süresi içinde ödemezsen başvurun silinir</strong>. 2026 ücreti {s.ucretTL.toLocaleString("tr-TR")} TL&apos;ydi; şehit eşi ve çocukları, gaziler, gazi eşi ve çocuklarından ücret alınmaz.</li>
        <li>Ücret kılavuzdaki bankalardan ya da ÖSYM&apos;nin ödeme sayfasından kartla ödenir. Ödeme, başvuru süresinin bittiği günün ertesi günü sona erer: bankada mesai bitiminde, kart, ATM ve internet bankacılığında saat 23.59&apos;da.</li>
        <li>Başvurunun dökümünü al ve sakla; sonraki aşamalarda gerekebilir.</li>
      </ul>
      <h3>Geç başvuru</h3>
      <p>Başvuru süresini kaçırırsan tek günlük geç başvuru hakkın var. O gün ücret <strong>%{s.gecBasvuruArtisYuzde} artırımlı</strong> ödenir ve yalnızca ÖSYM&apos;nin ödeme sayfasından kartla, aynı gün içinde ödenmelidir; bankadan ödeme yapılırsa başvuru tamamlanmış sayılmaz.</p>

      <h2>Sınava giderken</h2>
      <ul>
        <li><strong>Sınava giriş belgesi</strong> adresine gönderilmez; sınavdan yaklaşık 10 gün önce ais.osym.gov.tr&apos;den alırsın. Fotoğrafının göründüğü renkli ya da siyah beyaz çıktısı yanında olmalı, üzerine hiçbir şey yazılmamalı.</li>
        <li><strong>Kimlik:</strong> fotoğraflı nüfus cüzdanı, T.C. kimlik kartı ya da süresi dolmamış pasaportun aslı (Mavi Kart, KKTC kimlik kartı ve göç idaresi belgeleri gibi diğer kabul edilen belgeler kılavuzda sayılır). Sürücü belgesi, öğrenci kartı ve meslek kimlikleri kabul edilmez.</li>
        <li>Kalem, silgi, kalemtıraş ve peçeteyi ÖSYM verir. Binaya eşya emanete alınmaz; şeffaf pet şişede su getirebilirsin.</li>
        <li>Bina kapısında sınavdan en az <strong>bir saat önce</strong> ol. <strong>Saat 10.00&apos;dan sonra</strong> binaya alınmazsın; sınav {s.baslangicSaati}&apos;te başlar ve {s.sureDakika} dakika sürer.</li>
      </ul>

      <h2>Salonda</h2>
      <ul>
        <li>Sınavın <strong>ilk 110 dakikası</strong> dolmadan ve <strong>son 15 dakikasında</strong> salondan çıkamazsın; tuvalet için bile. Çıkan aday salona geri alınmaz.</li>
        <li>Soru kitapçığının boş yerlerini müsvedde olarak kullanabilirsin; soruları ya da cevapları başka bir kâğıda yazmak yasaktır.</li>
        <li>Soru kitapçık numarasını cevap kâğıdına doğru kodlamak senin sorumluluğundadır.</li>
      </ul>

      <h2>Sonuç</h2>
      <p>Sonuçlar sonuc.osym.gov.tr adresinde ve ÖSYM&apos;nin mobil uygulamasında açıklanır; belge basılıp gönderilmez. Sonuçta doğru ve yanlış sayıların, ALES puanların ve başarı sıraların Türkçe ve İngilizce yer alır. Belgenin altındaki kontrol koduyla kurumlar belgeni doğrulayabilir. Puanın açıklandığı tarihten itibaren {s.gecerlilikYil} yıl geçerlidir: <Link href="/gecerlilik-suresi/">geçerlilik süresini hesapla</Link>.</p>

      <h2>Engeli ya da sağlık sorunu olanlar</h2>
      <p>Engeli ya da sağlık sorunu olan adaylar, başvurudan önce kılavuzun 4.5 bölümünü okumalı; sınav uygulamalarından yararlanmak için gereken belgeler ve başvuru yolu orada anlatılır.</p>
    </YaziKabugu>
  );
}
