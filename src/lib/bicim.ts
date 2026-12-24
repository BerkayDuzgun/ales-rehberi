// Tarih ve sayı biçimleri: sunucu ve tarayıcıda aynı sonucu verir (Intl kullanılmaz, hidrasyon farkı olmaz)
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

/** "2027-04-18" → "18 Nisan 2027" (gun: true ise "18 Nisan 2027 Pazar") */
export function tarihYaz(iso: string, gun = false): string {
  const [y, a, g] = iso.split("-").map(Number) as [number, number, number];
  const metin = `${g} ${AY[a - 1]} ${y}`;
  return gun ? `${metin} ${GUN[new Date(Date.UTC(y, a - 1, g)).getUTCDay()]}` : metin;
}
/** "2027-02-24", "2027-03-04" → "24 Şubat – 4 Mart 2027" */
export function aralikYaz(a: string, b: string): string {
  const [ya, aa, ga] = a.split("-").map(Number) as [number, number, number];
  const [yb, ab] = b.split("-").map(Number) as [number, number, number];
  if (ya !== yb) return `${tarihYaz(a)} – ${tarihYaz(b)}`;
  return aa === ab ? `${ga} – ${tarihYaz(b)}` : `${ga} ${AY[aa - 1]} – ${tarihYaz(b)}`;
}
/** 72.456 → "72,46" (en çok 2 ondalık, gereksiz sıfırsız) */
export function sayiYaz(n: number, ondalik = 2): string {
  const s = (Math.round(n * 10 ** ondalik) / 10 ** ondalik).toFixed(ondalik).replace(/\.?0+$/, "");
  return s.replace(".", ",");
}
