import { YASAL_GUNCELLEME, pageMeta } from "@/lib/site";
export const metadata = pageMeta("Kullanım koşulları ve sorumluluk reddi – Lisansüstü Yolu", "Lisansüstü Yolu resmî bir ÖSYM, YÖK veya üniversite hizmeti değildir. Kullanım koşulları ve sorumluluk reddi.", "/kullanim-kosullari/");
export default function Sayfa() {
  return <article className="yazi"><p className="ust">Yasal</p><h1>Kullanım koşulları</h1>
    <h2>Resmî bir site değildir</h2>
    <p><strong>Lisansüstü Yolu&apos;nun ÖSYM, YÖK veya herhangi bir üniversiteyle resmî bağı yoktur.</strong> ALES sonuç belgesi yalnızca ÖSYM&apos;nin sisteminden alınır; lisansüstü başvurular üniversitelerin kendi sistemleri ve ilanları üzerinden yapılır.</p>
    <h2>Sorumluluk reddi</h2>
    <p>Bilgiler resmî belgelerden derlenir ve bilgilendirme amaçlıdır. Aktarım hatası, sonradan yapılan düzeltme veya güncelleme gecikmesi olabilir. Başvurmadan önce puan şartını, geçerlilik süresini ve diğer koşulları başvuracağın üniversitenin güncel ilanından ve ÖSYM&apos;nin duyurularından kontrol etmek senin sorumluluğundadır. Bu sitedeki bilgiyle resmî belgeler arasında fark olursa her zaman resmî belge geçerlidir.</p>
    <p>Sitedeki hesaplamalar yalnızca bilgilendirme içindir; resmî sonuç yerine geçmez, kabul sözü veya profesyonel danışmanlık değildir.</p>
    <h2>Kullanım</h2>
    <p>Siteyi kişisel hazırlığın için ücretsiz kullanabilirsin. Hizmeti aksatacak yoğunlukta otomatik istek gönderilmemelidir. Bu koşullar değişebilir; güncel hâli her zaman bu sayfadadır.</p>
    <p className="text-sm text-soluk">Son güncelleme: {YASAL_GUNCELLEME}</p></article>;
}
