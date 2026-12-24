import Link from "next/link";
import { YaziKabugu } from "@/components/YaziKabugu";
import { KAYNAK, OE } from "@/lib/ales";
import { pageMeta } from "@/lib/site";

const SLUG = "arastirma-gorevlisi-alimi";
export const metadata = pageMeta("Araştırma görevlisi ve öğretim görevlisi alımı: şartlar, ön ve nihai değerlendirme – Lisansüstü Yolu",
  "Yönetmeliğe göre Arş. Gör. ve Öğr. Gör. alımı: ALES 70 ve yabancı dil 50 şartı, ilan, ön değerlendirme, giriş sınavı, nihai değerlendirme oranları ve 65 barajı.", `/rehber/${SLUG}/`);

export default function Sayfa() {
  const d = OE.degerlendirme;
  return (
    <YaziKabugu slug={SLUG} kaynak={<ul>
      <li>{KAYNAK.yonetmelik}: RG 9.11.2018/30590, md. 2, 5–15.</li>
      <li>Değişiklikler: RG 3.10.2019/30907 (md. 7, geçici md. 2), RG 6.3.2026/33188 (md. 15/3). Konsolide metin bulunamadı; md. 15/2&apos;yi ekleyen değişiklik elimizde değil, başka değişiklik olup olmadığı doğrulanamadı.</li>
      <li>{KAYNAK.kilavuz}, md. 1.6.</li></ul>}>
      <p>Devlet ve vakıf üniversitelerinin araştırma görevlisi ve öğretim görevlisi kadrolarına yapılan atamalar aynı yönetmeliğe bağlıdır. Süreç dört adımdır: asgari şartlar, ilan ve başvuru, ön değerlendirme ile giriş sınavı, nihai değerlendirme.</p>

      <h2>1. Asgari şartlar</h2>
      <ul>
        <li>657 sayılı Devlet Memurları Kanunu&apos;nun 48. maddesindeki genel şartlar.</li>
        <li>ALES&apos;ten en az <strong>{OE.md6.alesEnAz}</strong>; YÖK&apos;ün kabul ettiği merkezi yabancı dil sınavından en az <strong>{OE.md6.yabanciDilEnAz}</strong> ya da eşdeğeri.</li>
        <li>Yabancı dille öğretim yapılan programlar, yabancı dil bilim alanındaki kadrolar, zorunlu yabancı dil dersleri ve uluslararası ilişkiler birimlerindeki öğretim görevlisi kadrolarında ilgili dilden en az <strong>{OE.md6.yabanciDilDilKadrolari}</strong>.</li>
        <li>Senatolar ALES ve yabancı dil için daha yüksek asgari puan belirleyebilir (meslek yüksekokullarının YÖK&apos;çe belirlenen uzmanlık alanları hariç).</li>
      </ul>
      <h3>Kadroya göre özel şartlar</h3>
      <ul>
        <li><strong>Araştırma görevlisi:</strong> devlet üniversitelerinde tezli yüksek lisans, doktora ya da sanatta yeterlik öğrencisi olmak. Asıl metindeki 35 yaş sınırı 2019 değişikliğiyle kaldırıldı.</li>
        <li><strong>Öğretim görevlisi:</strong> en az tezli yüksek lisans derecesi ya da lisans ve yüksek lisans derecesini birlikte veren bir programdan mezuniyet.</li>
        <li><strong>Meslek yüksekokullarının uzmanlık alanları:</strong> en az tezli yüksek lisans ya da lisans mezuniyeti ve belgelenmiş en az iki yıl alan tecrübesi.</li>
      </ul>
      <h3>ALES aranmayanlar</h3>
      <p>Doktora, sanatta yeterlik ya da tıpta, diş hekimliğinde, eczacılıkta veya veteriner hekimlikte uzmanlık eğitimini tamamlayanlarda, meslek yüksekokullarının uzmanlık alanlarına atanacaklarda ve daha önce öğretim elemanı kadrosunda çalışmış ya da çalışanlarda merkezi sınav şartı aranmaz. Muafiyetten yararlananların ALES puanı ön ve nihai değerlendirmede <strong>{OE.md6.muafiyetteAlesKabul}</strong> sayılır. Meslek yüksekokullarında, yabancı dil kadroları dışında yabancı dil şartı da aranmaz.</p>
      <p>Uzmanlık eğitimine başlayanların araştırma görevlisi kadrosuna atanması, devlet hizmeti yükümlülüğü kurasıyla yapılan atamalar, görev süresi uzatmaları ve yabancı uyruklu sözleşmeli öğretim elemanları bu yönetmeliğin dışındadır.</p>

      <h2>2. İlan ve başvuru</h2>
      <p>İlanda aranan şartlar, son başvuru tarihi, ön değerlendirme sonuçlarının ilan tarihi, giriş sınavı tarihi ve sonuçların açıklanacağı günlerle internet adresleri yer alır. Son başvuru tarihi ilandan itibaren <strong>15 günden az olamaz</strong>. Başvuru şahsen, postayla ya da ilanda belirtilmişse internetten yapılır; postadaki gecikmeler dikkate alınmaz. İlanlar belirli bir adayı tarif eden özel şart içeremez.</p>

      <h2>3. Ön değerlendirme ve giriş sınavı</h2>
      <p>Jüri, ilan edilen kadro sayısının <strong>{OE.onDegerlendirmeKat} katına</strong> kadar adayı giriş sınavına çağırır. Sıralama puanı:</p>
      <ul>
        <li>Çoğu kadroda: ALES %{d.diger.on.ales} + yabancı dil %{d.diger.on.dil}</li>
        <li>Yabancı dil kadrolarında: ALES %{d.dil.on.ales} + yabancı dil %{d.dil.on.dil}</li>
        <li>Meslek yüksekokullarında: ALES %{d.myo.on.ales} + lisans mezuniyet notu %{d.myo.on.lisans}</li>
      </ul>
      <p>Son sırada eşit puanlı birden çok aday varsa hepsi çağrılır; başvuran sayısı kadronun {OE.onDegerlendirmeKat} katından azsa bütün adaylar sınava girer.</p>
      <p>Giriş sınavını üç asıl, bir yedek öğretim üyesinden oluşan jüri yapar. Yabancı dil bilim alanındaki kadrolarda ve zorunlu yabancı dil dersi kadrolarında sınav <strong>sözlü</strong>, diğer kadrolarda <strong>yazılıdır</strong>. Yabancı dille öğretim yapılan programlarda sözlü sınav yapılır; senato karar verirse sözlüden 60 ve üstü alanlar yazılı sınava da girer ve giriş notu ikisinin ortalamasıdır. Sözlü sınavdan <strong>{OE.sozluBaraj}</strong> altı alan nihai değerlendirmeye geçemez.</p>

      <h2>4. Nihai değerlendirme</h2>
      <ul>
        <li>Çoğu kadroda: ALES %{d.diger.nihai.ales} + lisans notu %{d.diger.nihai.lisans} + yabancı dil %{d.diger.nihai.dil} + giriş sınavı %{d.diger.nihai.giris}</li>
        <li>Yabancı dil kadrolarında: ALES %{d.dil.nihai.ales} + lisans notu %{d.dil.nihai.lisans} + yabancı dil %{d.dil.nihai.dil} + giriş sınavı %{d.dil.nihai.giris}</li>
        <li>Meslek yüksekokullarında: ALES %{d.myo.nihai.ales} + lisans notu %{d.myo.nihai.lisans} + giriş sınavı %{d.myo.nihai.giris}</li>
      </ul>
      <p>Değerlendirme puanı <strong>{OE.nihaiBaraj}</strong>&apos;in altında kalan başarısız sayılır. Kadro sayısı kadar aday başarı sırasına göre belirlenir ve aynı sayıda yedek ilan edilir. Lisans notu 4&apos;lük ya da 5&apos;lik sistemdeyse 100&apos;lük karşılığı YÖK kararıyla belirlenir.</p>
      <p><Link href="/kadro-puani/">Kadro puanı hesaplayıcısında</Link> kendi puanlarınla iki aşamayı da hesaplayabilirsin.</p>

      <h2>Öncelikli alanlar</h2>
      <p>YÖK&apos;ün belirlediği öncelikli alanlarda lisansüstü eğitim için açılan araştırma görevlisi kadrolarında giriş sınavı sözlüdür. Jürinin en az bir üyesi başka bir devlet üniversitesindendir ve sözlüden <strong>{OE.oncelikliAlanSozluBaraj}</strong> altı alan nihai değerlendirmeye geçemez.</p>
      <p>Yönetmeliğin 2026 değişikliğine göre, YÖK&apos;ün belirlediği üniversitelerin öncelikli alanlardaki doktora programlarına öğrenci seçimi ayrı yapılır:</p>
      <ul>
        <li>Kontenjanın en fazla {d.oncelikliDoktora.onKat} katı aday, ALES %{d.oncelikliDoktora.on.ales} + yabancı dil %{d.oncelikliDoktora.on.dil} + lisans notu %{d.oncelikliDoktora.on.lisans} ile YÖK&apos;ün merkezi yaptığı yazılı sınava girer; yazılıdan {d.oncelikliDoktora.yaziliBaraj} altı başarısızdır.</li>
        <li>Nihai puan: ALES %{d.oncelikliDoktora.nihai.ales} + lisans notu %{d.oncelikliDoktora.nihai.lisans} + yabancı dil %{d.oncelikliDoktora.nihai.dil} + yazılı sınav %{d.oncelikliDoktora.nihai.yazili}; {d.oncelikliDoktora.nihaiBaraj} altı başarısızdır.</li>
        <li>Kazananlar öncelikli alanlar kapsamında araştırma görevlisi kadrolarına atanır.</li>
      </ul>
    </YaziKabugu>
  );
}
