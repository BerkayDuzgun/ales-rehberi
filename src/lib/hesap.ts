// Hesaplayıcıların saf işlevleri (tests/hesap.test.mjs). Ağırlık ve barajlar ales.json'dan gelir; burada sayı yazılmaz.

/** ISO tarihe yıl ekler; 29 Şubat hedef yılda yoksa 28 Şubat olur */
export function yilEkle(iso: string, yil: number): string {
  const [y, a, g] = iso.split("-").map(Number) as [number, number, number];
  const hy = y + yil, sonGun = new Date(Date.UTC(hy, a, 0)).getUTCDate();
  return `${hy}-${String(a).padStart(2, "0")}-${String(Math.min(g, sonGun)).padStart(2, "0")}`;
}
/** İki ISO tarih arasındaki gün farkı (b − a) */
export function gunFarki(a: string, b: string): number {
  const t = (x: string) => { const [y, m, d] = x.split("-").map(Number) as [number, number, number]; return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 86400000);
}
export function isoGecerliMi(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, a, g] = s.split("-").map(Number) as [number, number, number];
  const d = new Date(Date.UTC(y, a - 1, g));
  return d.getUTCFullYear() === y && d.getUTCMonth() === a - 1 && d.getUTCDate() === g && y >= 2000 && y <= 2100;
}

export type Girdi = "ales" | "dil" | "lisans" | "giris" | "yazili";
export interface Agirliklar { on: Partial<Record<Girdi, number>>; nihai: Partial<Record<Girdi, number>> }
/** Yüzde ağırlıklarla toplam: { ales: 60, dil: 40 } ve puanlar → 0–100 arası puan. Eksik girdi varsa null. */
export function agirlikli(agirlik: Partial<Record<Girdi, number>>, puan: Partial<Record<Girdi, number | null>>): number | null {
  let t = 0;
  for (const [k, w] of Object.entries(agirlik) as [Girdi, number][]) {
    const p = puan[k];
    if (p === null || p === undefined || !Number.isFinite(p)) return null;
    t += (w * p) / 100;
  }
  return t;
}
/** 0–100 arası puan mı (boş metin null) */
export function puanOku(s: string): number | null {
  const t = s.trim().replace(",", ".");
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : NaN;
}

/** ALES ağırlıklı puanı (AP): standart puanlarla. Sonuç ALES puanı değildir; dönüşüm için oturum istatistikleri gerekir. */
export function agirlikliPuan(spSayisal: number, spSozel: number, w: { sayisal: number; sozel: number }): number {
  return w.sayisal * spSayisal + w.sozel * spSozel;
}
/** Ham puan (net): doğru − yanlış/4 */
export function hamPuan(dogru: number, yanlis: number): number {
  return dogru - yanlis / 4;
}

/** Lisansüstü başvuru puanı: ağırlıkları kullanıcı ilandan girer (kılavuz md. 1.7: ALES en az %50).
 *  Ağırlığı boş/0 olan bileşen kullanılmaz. Toplam ağırlık 100 değilse ya da kullanılan bir bileşenin puanı yoksa puan null. */
export interface Bilesen { puan: number | null; agirlik: number | null }
export function lisansustuPuan(b: Bilesen[]): { toplamAgirlik: number; puan: number | null } {
  const kullanilan = b.filter((x) => x.agirlik !== null && x.agirlik > 0);
  const toplamAgirlik = Math.round(kullanilan.reduce((t, x) => t + x.agirlik!, 0) * 1000) / 1000;
  if (toplamAgirlik !== 100 || kullanilan.some((x) => x.puan === null || !Number.isFinite(x.puan))) return { toplamAgirlik, puan: null };
  return { toplamAgirlik, puan: kullanilan.reduce((t, x) => t + (x.puan! * x.agirlik!) / 100, 0) };
}
