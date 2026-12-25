/** 2027 ALES adımları (public/data/ales.json takvim2027; ÖSYM sınav takvimi) ve "sıradaki adım" hesabı. Saatler Türkiye saati. */
import { OTURUM_2027 } from "./ales";
import { aralikYaz, tarihYaz } from "./bicim";

export interface Adim { ad: string; bas: string; bit: string; metin: string }
export const ADIMLAR: Adim[] = Object.entries(OTURUM_2027).flatMap(([ad, o]) => [
  { ad: `2027-${ad} başvurusu`, bas: o.basvuru.baslangic, bit: o.basvuru.bitis, metin: aralikYaz(o.basvuru.baslangic, o.basvuru.bitis) },
  { ad: `2027-${ad} geç başvurusu`, bas: o.gecBasvuruGunu, bit: o.gecBasvuruGunu, metin: tarihYaz(o.gecBasvuruGunu) },
  { ad: `2027-${ad} sınavı`, bas: o.sinavTarihi, bit: o.sinavTarihi, metin: tarihYaz(o.sinavTarihi, true) },
  ...(o.sonucTarihi ? [{ ad: `2027-${ad} sonuçları`, bas: o.sonucTarihi, bit: o.sonucTarihi, metin: tarihYaz(o.sonucTarihi) }] : []),
]);
const gun = (iso: string) => { const [y, a, g] = iso.slice(0, 10).split("-").map(Number) as [number, number, number]; return Date.UTC(y, a - 1, g) / 864e5; };
/** Türkiye saatiyle bugün: "2026-12-25" */
export function bugunTR(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
/** Bugün süren ya da sıradaki ilk adım; hepsi geçtiyse null */
export function siradaki(bugun: string): { adim: Adim; durum: "suruyor" | "gelecek"; gun: number } | null {
  for (const adim of ADIMLAR) {
    if (bugun > adim.bit) continue;
    return bugun >= adim.bas ? { adim, durum: "suruyor", gun: gun(adim.bit) - gun(bugun) } : { adim, durum: "gelecek", gun: gun(adim.bas) - gun(bugun) };
  }
  return null;
}
