import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Sık sorulan sorular – Lisansüstü Yolu", "Lisansüstü Yolu'nun nasıl çalıştığı, bilgilerin kaynağı ve gizlilik hakkında sık sorulan sorular.", "/sss/");

/**
 * SSS iskeleti (Faz 0): yalnızca sitenin kendisiyle ilgili sorular. ALES'le ilgili sorular (geçerlilik süresi, asgari puanlar,
 * puan hesabı) belgeler okunup doğrulandıktan sonra kaynağıyla birlikte eklenir.
 */
const SORULAR: { s: string; c: string }[] = [
  { s: "Lisansüstü Yolu resmî bir site mi?", c: "Hayır. ÖSYM, YÖK veya herhangi bir üniversiteyle bağı olmayan bağımsız bir rehberdir. Sınav ve başvuru işlemleri yalnızca ilgili kurumların resmî sistemlerinden yapılır." },
  { s: "Bilgiler nereden alınıyor?", c: "ÖSYM'nin ALES kılavuzları ve sayısal bilgi belgeleri ile Resmî Gazete'de yayımlanan yönetmeliklerden. Her bölümde dayandığı belgenin adı ve tarihi yazılır." },
  { s: "Girdiğim bilgiler bir yere gönderiliyor mu?", c: "Hayır. Üyelik yoktur; girdiğin değerler yalnızca tarayıcının yerel depolamasında, bu cihazda saklanır." },
  { s: "Site ücretli mi?", c: "Hayır, ücretsizdir. Giderler sayfalardaki reklamlarla karşılanır; reklam çerezleri yalnızca onay verirsen çalışır." },
  { s: "Bir hata gördüm, nasıl bildiririm?", c: "Sayfanın adresini, gördüğün bilgiyi ve doğrusunun geçtiği resmî belgeyi İletişim sayfasındaki adrese yaz." },
];

export default function Sayfa() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SORULAR.map((q) => ({ "@type": "Question", name: q.s, acceptedAnswer: { "@type": "Answer", text: q.c } })) };
  return <article className="yazi"><JsonLd veri={ld} /><p className="ust">Yardım</p><h1>Sık sorulan sorular</h1>
    {SORULAR.map((q) => <section key={q.s}><h2>{q.s}</h2><p>{q.c}</p></section>)}
    <p className="mt-8 text-soluk">Sorunun yanıtı burada yoksa <Link href="/iletisim/">bize yaz</Link>.</p></article>;
}
