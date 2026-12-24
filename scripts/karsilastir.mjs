// public/data/ales.json ile kodu görmeyen ikinci okuyucunun çıktısını (data/ikinci_okuma.json) alan alan karşılaştırır.
// İkinci okuyucu PDF sayfalarını görsel olarak, yönetmeliği kendi yöntemiyle okudu; bu betik onun sözlüğünü bizimkine eşler.
// Çalıştırma: node scripts/karsilastir.mjs   (fark varsa 1 ile çıkar)
import { readFileSync } from "node:fs";

const A = JSON.parse(readFileSync("public/data/ales.json", "utf8"));
const B = JSON.parse(readFileSync("data/ikinci_okuma.json", "utf8"));
let alan = 0;
const farklar = [];
/** Anahtar sırasından bağımsız karşılaştırma */
const kanon = (x) => JSON.stringify(x, (_, v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
const es = (ad, a, b) => { alan++; if (kanon(a) !== kanon(b)) farklar.push(`${ad}: bizde ${JSON.stringify(a)}, ikinci okumada ${JSON.stringify(b)}`); };

const fark = new Map(A.kilavuzFarklari.map((f) => [`${f.kilavuz}|${f.oturum}|${f.alan}`, f.deger]));
for (const no of ["1", "2", "3"]) {
  const k = B.kilavuz[no], dosya = `ales2026_${no}_basvuru_kilavuzu.pdf`;
  for (const [ad, o] of Object.entries(A.oturumlar2026)) {
    const bizim = (alanAd, deger) => fark.get(`${dosya}|${ad}|${alanAd}`) ?? deger;
    const b = k.oturumlar[ad];
    es(`k${no} ${ad} sınav`, bizim("sinavTarihi", o.sinavTarihi), b.sinavTarihi);
    es(`k${no} ${ad} başvuru`, [o.basvuru.baslangic, o.basvuru.bitis], [b.basvuruBaslangic, b.basvuruBitis]);
    es(`k${no} ${ad} ücret son gün`, o.ucretSonGun, b.ucretSonGun);
    es(`k${no} ${ad} geç başvuru`, o.gecBasvuruGunu, b.gecBasvuruGunu);
  }
  const s = A.sinav;
  es(`k${no} saat`, s.baslangicSaati, k.baslangicSaati); es(`k${no} süre`, s.sureDakika, k.sureDakika);
  es(`k${no} ücret`, s.ucretTL, k.ucretTL); es(`k${no} geç artış`, s.gecBasvuruArtisYuzde, k.gecBasvuruArtisYuzde);
  es(`k${no} soru`, [s.testler.sayisal, s.testler.sozel], [k.sayisalSoru, k.sozelSoru]);
  es(`k${no} geçerlilik`, s.gecerlilikYil, k.gecerlilikYil); es(`k${no} kadro başarı`, s.basariPuaniKadro, k.kadroBasariPuani);
  es(`k${no} SP`, [A.puanlama.standartPuan.ortalama, A.puanlama.standartPuan.standartSapma], [k.standartPuanOrtalama, k.standartPuanSS]);
  for (const pt of ["SAY", "SOZ", "EA"]) es(`k${no} ağırlık ${pt}`, [A.puanlama.agirliklar[pt].sayisal, A.puanlama.agirliklar[pt].sozel], k.agirlik[pt]);
  // Formül: boşluk, çarpma ve tire biçimleri sadeleştirilip karşılaştırılır
  const f = (x) => x.replace(/ALES( Puanı)?\s*=/i, "").replace(/[\s·×*]/g, "").replace(/[−–]/g, "-").replace(/[{}]/g, (c) => (c === "{" ? "(" : ")")).replace(/\[|\]/g, (c) => (c === "[" ? "(" : ")"));
  // İkinci okuyucu değişken tanımlarını formülün ardına ";" ile yazdı: formül ve tanımlar ayrı karşılaştırılır
  const [formul, tanim = ""] = k.donusumFormulu.split(";");
  es(`k${no} formül`, f(A.puanlama.donusum), f(formul));
  const tanimlar = Object.fromEntries(tanim.split(",").filter((x) => x.includes(":")).map((x) => x.split(":").map((y) => y.trim().toLocaleLowerCase("tr"))));
  es(`k${no} formül değişkenleri`, Object.fromEntries(Object.entries(A.puanlama.degiskenler).map(([a, b]) => [a.toLocaleLowerCase("tr"), b.toLocaleLowerCase("tr")])), tanimlar);
  const l = A.lisansustuKilavuz, m = k.lisansustu;
  es(`k${no} LÜ YL/doktora`, l.yuksekLisansVeDoktora, m.ylVeDoktoraEnAz); es(`k${no} LÜ lisansla doktora`, l.lisanslaDoktora, m.lisanslaDoktoraEnAz);
  es(`k${no} LÜ ağırlık`, l.alesAgirligiEnAzYuzde, m.alesAgirligiEnAzYuzde);
  es(`k${no} LÜ uzmanlık`, l.uzmanlikMezunuSenatoAraligi, [m.uzmanlikMezunuSenatoAlt, m.uzmanlikMezunuSenatoUst]);
  es(`k${no} LÜ sanatta yeterlik`, [l.sanattaYeterlikSozel.yuksekLisansla, l.sanattaYeterlikSozel.lisansla], [m.sanattaYeterlikSozelYL, m.sanattaYeterlikSozelLisans]);
  es(`k${no} LÜ temel tıp`, [l.temelTipDoktora.tusTemelTip, l.temelTipDoktora.alesSayisal], [m.temelTipTusEnAz, m.temelTipAlesSayisalEnAz]);
}
const o = A.ogretimElemani, y = B.yonetmelik, d = o.degerlendirme;
es("md5", [o.md5.basariPuani, o.md5.gecerlilikYil], [y.md5BasariPuani, y.md5GecerlilikYil]);
es("md6", [o.md6.alesEnAz, o.md6.yabanciDilEnAz, o.md6.yabanciDilDilKadrolari, o.md6.muafiyetteAlesKabul], [y.md6AlesEnAz, y.md6DilEnAz, y.md6DilKadrolariDilEnAz, y.md6MuafiyetteAlesKabul]);
es("md7 yaş sınırı yürürlükte", o.md7.yasSiniri !== null, y.md7YasSiniriYururlukte);
es("md10 kat", o.onDegerlendirmeKat, y.md10OnKat);
for (const k of ["dil", "diger", "myo"]) { es(`md10 ${k}`, d[k].on, y.md10[k]); es(`md12 ${k}`, d[k].nihai, y.md12[k]); }
es("md11 sözlü", o.sozluBaraj, y.md11SozluBaraj); es("md12 baraj", o.nihaiBaraj, y.md12Baraj); es("md15 sözlü", o.oncelikliAlanSozluBaraj, y.md15SozluBaraj);
const q = d.oncelikliDoktora, r = y.md15_3;
es("md15/3 kat", q.onKat, r.onKat); es("md15/3 ön", q.on, r.on); es("md15/3 nihai", q.nihai, r.nihai);
es("md15/3 barajlar", [q.yaziliBaraj, q.nihaiBaraj], [r.yaziliBaraj, r.nihaiBaraj]);
es("RG sayıları", o.belgeler.map((x) => x.resmiGazete.sayi), [y.rgSayilari.asil, y.rgSayilari.d2019, y.rgSayilari.d2026]);
es("md15 fıkra sayısı (asıl)", 1, y.md15FikraSayisiAsilMetinde);

console.log(`${alan} alan karşılaştırıldı, ${farklar.length} fark`);
for (const f of farklar) console.log("  FARK", f);
process.exit(farklar.length ? 1 : 0);
