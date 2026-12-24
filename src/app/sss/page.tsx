import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ALES } from "@/lib/ales";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ALES sık sorulan sorular – Lisansüstü Yolu", "ALES geçerlilik süresi, yüksek lisans ve araştırma görevlisi için gereken puan, yaş sınırı, soru sayısı ve netten puan hesabı: resmî kaynaklı yanıtlar.", "/sss/");

/** Sorular: ALES ile ilgili olanlar kılavuz ve yönetmelikten (kaynak yanıtın içinde), sonrakiler sitenin kendisiyle ilgili. */
const s = ALES.sinav, lu = ALES.lisansustuKilavuz, oe = ALES.ogretimElemani;
const SORULAR: { s: string; c: string; git?: [string, string] }[] = [
  { s: "ALES sonucu kaç yıl geçerli?", c: `Sonuçların açıklandığı tarihten itibaren ${s.gecerlilikYil} yıl (ÖSYM kılavuzu md. 1.5, yönetmelik md. 5). Süre sınav gününden değil sonuç gününden başlar.` },
  { s: "Yüksek lisans için kaç ALES gerekir?", c: `ÖSYM 2026-ALES kılavuzu md. 1.7'ye göre programın puan türünde en az ${lu.yuksekLisansVeDoktora}; lisans diplomasıyla doktora için en az ${lu.lisanslaDoktora}. Senatolar daha yüksek puan isteyebilir; tezsiz yüksek lisansta ALES istemeyebilir ya da daha düşük puan belirleyebilir. Kesin şart için üniversitenin ilanına bak.` },
  { s: "Araştırma görevlisi olmak için kaç ALES gerekir?", c: `Alanındaki puan türünde en az ${oe.md6.alesEnAz} ve merkezi yabancı dil sınavından en az ${oe.md6.yabanciDilEnAz} (yönetmelik md. 6). Senatolar daha yüksek puan isteyebilir.` },
  { s: "Araştırma görevlisi için yaş sınırı var mı?", c: "Yönetmeliğin asıl metnindeki 35 yaş sınırı 3 Ekim 2019 tarihli değişiklikle kaldırıldı. Devlet üniversitelerinde tezli yüksek lisans, doktora ya da sanatta yeterlik öğrencisi olma şartı sürüyor." },
  { s: "ALES'te kaç soru var, süre ne kadar?", c: `${s.testler.sayisal} sayısal ve ${s.testler.sozel} sözel soru; cevaplama süresi ${s.sureDakika} dakika, sınav saat ${s.baslangicSaati}'te başlar (2026 kılavuzu).` },
  { s: "Netlerimle ALES puanımı hesaplayabilir miyim?", c: "Kesin olarak hayır. Puan, oturumdaki adayların ham puan ortalaması ve standart sapmasına göre hesaplanır; bu sayılar kılavuzda ve sonuçlarda yer almaz. Bu sitede yalnızca neti (doğru − yanlış ÷ 4) hesaplıyoruz.", git: ["/rehber/ales-puani-nasil-hesaplanir/#net-hesapla", "Net hesaplayıcıya git"] },
  { s: "ALES'e başvururken puan türü seçiyor muyum?", c: "Hayır. Herkes sayısal ve sözel teste girer; her aday için sayısal, sözel ve eşit ağırlık olmak üzere üç ağırlıklı puan hesaplanır (kılavuz md. 3.9). Sonuçta üç puan da başarı sıralarıyla yer alır (md. 3.10); hangisinin geçerli olduğunu başvurduğun program ya da kadro belirler.", git: ["/rehber/ales-puan-turleri/", "ALES puan türleri yazısı"] },
  { s: "Yanlış cevaplar doğruları götürür mü?", c: "Evet. Her testte doğru sayısından yanlış sayısının dörtte biri çıkarılarak ham puan bulunur (kılavuz md. 3.9): 4 yanlış 1 doğruyu götürür. Boş bıraktığın soru puanı etkilemez." },
  { s: "Yüksek lisans başvurusunda ALES ne kadar etkili?", c: `Üniversite, ALES puanını %${lu.alesAgirligiEnAzYuzde}'den az olmamak koşuluyla ne ağırlıkla değerlendireceğini ilanda duyurur; ALES'i yalnız ön eleme için ya da kendi sınavının parçası olarak da kullanabilir (kılavuz md. 1.7). Diğer bileşenler ve oranları ilanda yazar.`, git: ["/lisansustu-puani/", "Lisansüstü başvuru puanını hesapla"] },
  { s: "Sonuç belgesi adresime gönderilir mi?", c: "Hayır. Sonuçları ÖSYM'nin sonuç sitesinden (sonuc.osym.gov.tr) ya da mobil uygulamasından T.C. kimlik numaran ve şifrenle öğrenirsin; sonuç belgesi basılıp adresine gönderilmez. İnternetteki duyurular ve sonuç bilgileri tebliğ hükmündedir (kılavuz md. 3.10)." },
  { s: "Yurt dışında yüksek lisans için ALES şart mı?", c: "Üniversitelerin öğretim elemanı ihtiyacı için yurt dışına lisansüstü öğrenime gönderilecek adayların ALES'e girmesi zorunludur. Mecburi hizmet yükümlülüğü olmadan kendi imkânlarıyla yurt dışında okuyacaklar için zorunlu değildir; bazı kurumlar burs verirken ALES sonucunu kullanabilir (kılavuz md. 1.8, 1.9)." },
  { s: "Doktora yaptım, kadro başvurusunda ALES gerekir mi?", c: `Hayır. Doktora, sanatta yeterlik ya da tıpta, diş hekimliğinde, eczacılıkta, veteriner hekimlikte uzmanlık tamamlayanlarda merkezi sınav şartı aranmaz ve değerlendirmede ALES puanı ${oe.md6.muafiyetteAlesKabul} sayılır (yönetmelik md. 6, 14).` },
  { s: "Lisansüstü Yolu resmî bir site mi?", c: "Hayır. ÖSYM, YÖK veya herhangi bir üniversiteyle bağı olmayan bağımsız bir rehberdir. Sınav ve başvuru işlemleri yalnızca ilgili kurumların resmî sistemlerinden yapılır." },
  { s: "Girdiğim bilgiler bir yere gönderiliyor mu?", c: "Hayır. Üyelik yoktur; hesaplayıcılara yazdığın değerler yalnızca tarayıcında işlenir, sunucuya gönderilmez." },
  { s: "Bir hata gördüm, nasıl bildiririm?", c: "Sayfanın adresini, gördüğün bilgiyi ve doğrusunun geçtiği resmî belgeyi İletişim sayfasındaki adrese yaz." },
];

export default function Sayfa() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SORULAR.map((q) => ({ "@type": "Question", name: q.s, acceptedAnswer: { "@type": "Answer", text: q.c } })) };
  return <article className="yazi"><JsonLd veri={ld} /><p className="ust">Yardım</p><h1>Sık sorulan sorular</h1>
    {SORULAR.map((q) => <section key={q.s}><h2>{q.s}</h2><p>{q.c}</p>{q.git && <p><Link href={q.git[0]}>{q.git[1]}</Link></p>}</section>)}
    <p className="mt-8 text-soluk">Sorunun yanıtı burada yoksa <Link href="/iletisim/">bize yaz</Link>.</p></article>;
}
