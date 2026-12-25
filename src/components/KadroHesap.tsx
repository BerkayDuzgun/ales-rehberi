"use client";
import { useId, useState } from "react";
import { sayiYaz } from "@/lib/bicim";
import { agirlikli, puanOku, type Girdi } from "@/lib/hesap";
import { DisBaglanti } from "@/components/DisBaglanti";

export type Kategori = "diger" | "dil" | "myo" | "oncelikliDoktora";
export interface KadroVeri {
  degerlendirme: Record<Kategori, { ad: string; on: Partial<Record<Girdi, number>>; nihai: Partial<Record<Girdi, number>>; onKat?: number; yaziliBaraj?: number; nihaiBaraj?: number }>;
  alesEnAz: number; dilEnAz: number; dilKadroDilEnAz: number; muafiyetAles: number; onKat: number; sozluBaraj: number; nihaiBaraj: number;
}

const SECENEK: { k: Kategori; ad: string; acik: string }[] = [
  { k: "diger", ad: "Araştırma görevlisi / öğretim görevlisi", acik: "Fakülte ve enstitülerdeki kadroların çoğu" },
  { k: "dil", ad: "Yabancı dil kadrosu", acik: "Yabancı dille öğretim yapılan program, yabancı dil bilim alanı, zorunlu yabancı dil dersi veya uluslararası ilişkiler birimi (md. 6/4); MYO'dakiler dahil" },
  { k: "myo", ad: "Meslek yüksekokulu", acik: "MYO kadroları (md. 6/4 kapsamındakiler hariç)" },
  { k: "oncelikliDoktora", ad: "Öncelikli alan doktora", acik: "YÖK'ün belirlediği öncelikli alanlarda doktora öğrencisi seçimi (md. 15/3, 2026 değişikliği)" },
];
const ETIKET: Record<Girdi, string> = {
  ales: "ALES puanı", dil: "Yabancı dil puanı", lisans: "Lisans mezuniyet notu (100'lük)", giris: "Giriş sınavı notu", yazili: "Merkezi yazılı sınav notu",
};
const KISA: Record<Girdi, string> = { ales: "ALES", dil: "yabancı dil", lisans: "lisans notu", giris: "giriş sınavı", yazili: "yazılı sınav" };
const ACIKLAMA: Partial<Record<Girdi, string>> = {
  ales: "Kadronun istediği puan türünde (sayısal, sözel ya da eşit ağırlık).",
  dil: "YÖK'ün kabul ettiği merkezi sınav ya da eşdeğeri.",
  lisans: "4'lük ya da 5'lik notun 100'lük karşılığı YÖK kararıyla belirlenir; çevrilmiş notu yaz.",
  giris: "Jürinin yaptığı yazılı ya da sözlü sınav. Senato kararıyla hem sözlü hem yazılı yapılan yabancı dil kadrolarında ikisinin ortalaması.",
  yazili: "YÖK'ün merkezi olarak yaptığı yazılı sınav.",
};

export function KadroHesap({ veri }: { veri: KadroVeri }) {
  const [kat, setKat] = useState<Kategori>("diger"), [muaf, setMuaf] = useState(false);
  const [deger, setDeger] = useState<Partial<Record<Girdi, string>>>({});
  const id = useId();
  const d = veri.degerlendirme[kat];
  const girdiler = [...new Set([...Object.keys(d.on), ...Object.keys(d.nihai)])] as Girdi[];
  const puan = Object.fromEntries(girdiler.map((g) => [g, g === "ales" && muaf && kat !== "oncelikliDoktora" ? veri.muafiyetAles : puanOku(deger[g] ?? "")])) as Record<Girdi, number | null>;
  const hatali = girdiler.filter((g) => Number.isNaN(puan[g]));
  // 100'lük alana 4'lük/5'lik not yazılmış olabilir: uyarılır ve 100'lük karşılığı yazılana dek puan hesaplanmaz
  const lisansKucuk = puan.lisans != null && !Number.isNaN(puan.lisans) && puan.lisans > 0 && puan.lisans <= 5;
  const temiz = Object.fromEntries(girdiler.map((g) => [g, Number.isNaN(puan[g]) || (g === "lisans" && lisansKucuk) ? null : puan[g]]));
  const on = agirlikli(d.on, temiz), nihai = agirlikli(d.nihai, temiz);
  const nihaiBaraj = d.nihaiBaraj ?? veri.nihaiBaraj;

  // Asgari şart denetimleri: yalnızca girilen değerler için
  const denetim: { ad: string; tamam: boolean | null; basvuru?: boolean }[] = [];
  if (puan.ales !== null && !Number.isNaN(puan.ales) && !(muaf && kat !== "oncelikliDoktora")) denetim.push({ ad: `ALES en az ${veri.alesEnAz}`, tamam: puan.ales >= veri.alesEnAz, basvuru: true });
  if ("dil" in d.on || "dil" in d.nihai) {
    const esik = kat === "dil" ? veri.dilKadroDilEnAz : veri.dilEnAz;
    if (puan.dil !== null && !Number.isNaN(puan.dil)) denetim.push({ ad: `Yabancı dil en az ${esik}`, tamam: puan.dil >= esik, basvuru: true });
  }
  if (kat === "oncelikliDoktora" && puan.yazili !== null && !Number.isNaN(puan.yazili)) denetim.push({ ad: `Yazılı sınav en az ${d.yaziliBaraj}`, tamam: puan.yazili >= d.yaziliBaraj! });
  if (nihai !== null) denetim.push({ ad: `Nihai değerlendirme en az ${nihaiBaraj}`, tamam: nihai >= nihaiBaraj });

  const formul = (a: Partial<Record<Girdi, number>>) => Object.entries(a).map(([k, w]) => `%${w} ${KISA[k as Girdi]}`).join(" + ");
  return (
    <div className="kagit p-4 sm:p-6">
      <fieldset>
        <legend className="mb-2 font-semibold">Kadro türü</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SECENEK.map((s) => (
            <label key={s.k} className={`flex min-h-11 cursor-pointer gap-3 rounded-kose border p-3 ${kat === s.k ? "border-marka bg-marka-zemin" : "border-cizgi"}`}>
              <input type="radio" name={`${id}-k`} className="mt-1 size-4 shrink-0" checked={kat === s.k} onChange={() => setKat(s.k)} />
              <span><span className="block font-semibold">{s.ad}</span><span className="block text-sm text-soluk">{s.acik}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {girdiler.map((g) => (
          <div key={g}>
            <label htmlFor={`${id}-${g}`} className="mb-1 block font-semibold">{ETIKET[g]}</label>
            <input id={`${id}-${g}`} className="alan rakam" inputMode="decimal" autoComplete="off" placeholder="0–100"
              value={g === "ales" && muaf && kat !== "oncelikliDoktora" ? String(veri.muafiyetAles) : (deger[g] ?? "")}
              disabled={g === "ales" && muaf && kat !== "oncelikliDoktora"}
              aria-invalid={hatali.includes(g) || undefined} aria-describedby={`${id}-${g}-a`}
              onChange={(e) => setDeger({ ...deger, [g]: e.target.value })} />
            <p id={`${id}-${g}-a`} className={`mt-1 text-sm ${hatali.includes(g) || (g === "lisans" && lisansKucuk) ? "font-semibold text-uyari" : "text-soluk"}`}>{hatali.includes(g) ? "0 ile 100 arasında bir sayı yaz." : g === "lisans" && lisansKucuk ? "Bu 4'lük ya da 5'lik not gibi görünüyor; 100'lük karşılığını yaz." : ACIKLAMA[g]}</p>
            {/* YÖK'ün resmî dönüşüm tabloları: değerler burada kopyalanmaz, yalnız kaynağa bağlanır */}
            {g === "lisans" && <p className="mt-1 text-sm text-soluk" data-donusum>YÖK&apos;ün resmî dönüşüm tabloları:{" "}
              <DisBaglanti href="https://oyp.yok.gov.tr/Documents/Anasayfa/4lukSistem.pdf" className="inline-flex min-h-11 items-center underline underline-offset-4">4&apos;lük → 100&apos;lük</DisBaglanti>,{" "}
              <DisBaglanti href="https://oyp.yok.gov.tr/Documents/Anasayfa/5likSistem.pdf" className="inline-flex min-h-11 items-center underline underline-offset-4">5&apos;lik → 100&apos;lük</DisBaglanti> (PDF).</p>}
            {g === "ales" && kat !== "oncelikliDoktora" && (
              <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" className="size-4" checked={muaf} onChange={(e) => setMuaf(e.target.checked)} />
                ALES muafiyetinden yararlanıyorum (puan {veri.muafiyetAles} sayılır)
              </label>
            )}
          </div>
        ))}
      </div>

      {denetim.length > 0 && (
        <ul className="mt-6 space-y-1" aria-label="Asgari şartlar">
          {denetim.map((x) => <li key={x.ad} className="flex gap-2"><span aria-hidden className={x.tamam ? "text-basari" : "text-uyari"}>{x.tamam ? "✓" : "✗"}</span><span>{x.ad}: <strong className={x.tamam ? "text-basari" : "text-uyari"}>{x.tamam ? "karşılanıyor" : "karşılanmıyor"}</strong></span></li>)}
        </ul>
      )}
      {/* Başvuru şartı (ALES, yabancı dil) ile değerlendirme barajı (yazılı, nihai) ayrı söylenir */}
      {denetim.some((x) => x.tamam === false && x.basvuru) ? <p className="mt-2 font-semibold text-uyari" data-karar>Asgari başvuru şartı karşılanmıyor: bu puanlarla bu kadroya başvuramazsın.</p>
        : denetim.some((x) => x.tamam === false) && <p className="mt-2 font-semibold text-uyari" data-karar>Baraj karşılanmıyor: bu puanlarla bu kadroda başarılı sayılmazsın.</p>}
      <div aria-live="polite" className="mt-4 grid gap-4 border-t border-cizgi pt-4 sm:grid-cols-2">
        <Sonuc ad="Ön değerlendirme" deger={on} formul={formul(d.on)}
          not={on === null && lisansKucuk && "lisans" in d.on ? "Lisans notunun 100'lük karşılığını yazınca hesaplanır." : `Sıralama içindir, barajı yok: ilan edilen kadronun ${d.onKat ?? veri.onKat} katına kadar aday sınava çağrılır.`} />
        <Sonuc ad="Nihai değerlendirme" deger={nihai} formul={formul(d.nihai)}
          not={nihai === null && lisansKucuk && "lisans" in d.nihai ? "Lisans notunun 100'lük karşılığını yazınca hesaplanır." : nihai === null && hatali.length ? "Hatalı alanları düzeltince hesaplanır." : nihai === null ? `${ETIKET[kat === "oncelikliDoktora" ? "yazili" : "giris"]} dahil bütün alanları doldurunca hesaplanır.` : `${nihaiBaraj} altı başarısız sayılır.`} />
      </div>
      {kat === "dil" && <p className="mt-3 text-sm text-soluk">Sözlü sınavdan {veri.sozluBaraj} altı alanlar nihai değerlendirmeye geçemez (md. 11/3).</p>}
      <p className="mt-3 text-sm text-soluk">Senatolar ALES ve yabancı dil için bu eşiklerin üstünde puan isteyebilir (md. 6/2); kesin şart ilanda yazar.</p>
    </div>
  );
}

function Sonuc({ ad, deger, formul, not }: { ad: string; deger: number | null; formul: string; not: string }) {
  return (
    <div>
      <p className="ust">{ad}</p>
      <p className="mt-1 font-serif text-4xl font-semibold"><span className="rakam">{deger === null ? "—" : sayiYaz(deger)}</span></p>
      <p className="mt-1 text-sm">{formul}</p>
      <p className="mt-1 text-sm text-soluk">{not}</p>
    </div>
  );
}
