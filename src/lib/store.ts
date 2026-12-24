"use client";
import { useSyncExternalStore } from "react";

/** Bu cihazda tutulan ayarlar (localStorage, "ales:" öneki). Sunucuya hiçbir şey gitmez. */
const PREFIX = "ales:";
const dinleyen = new Set<() => void>();
const bellek = new Map<string, { ham: string | null; deger: unknown }>();
/** localStorage'a yazılamayan anahtarlar: bu oturumda bellekteki değer geçerli */
const yazilamadi = new Set<string>();

function oku<T>(ad: string, bos: T, gecerli: (x: unknown) => x is T): T {
  if (yazilamadi.has(ad) && bellek.has(ad)) return bellek.get(ad)!.deger as T;
  let ham: string | null = null;
  try { ham = localStorage.getItem(PREFIX + ad); } catch { return (bellek.get(ad)?.deger as T) ?? bos; }
  const b = bellek.get(ad);
  if (b && b.ham === ham) return b.deger as T;
  let deger = bos;
  try { if (ham !== null) { const v: unknown = JSON.parse(ham); if (gecerli(v)) deger = v; } } catch { /* bozuk: varsayılan */ }
  bellek.set(ad, { ham, deger });
  return deger;
}
export function yaz<T>(ad: string, deger: T) {
  const ham = JSON.stringify(deger);
  try { localStorage.setItem(PREFIX + ad, ham); yazilamadi.delete(ad); } catch { yazilamadi.add(ad); /* gizli mod / kota: yalnızca bellekte */ }
  bellek.set(ad, { ham, deger });
  dinleyen.forEach((f) => f());
}
function abone(f: () => void) {
  dinleyen.add(f);
  window.addEventListener("storage", f);
  return () => { dinleyen.delete(f); window.removeEventListener("storage", f); };
}
export function kalici<T>(ad: string, bos: T, gecerli: (x: unknown) => x is T) {
  const al = () => oku(ad, bos, gecerli);
  return Object.assign(() => useSyncExternalStore(abone, al, () => bos), { al });
}

const ONAYLAR = ["kabul", "gerekli", "bekliyor"] as const;
export type Onay = (typeof ONAYLAR)[number];
export const useOnay = kalici<Onay>("cerez", "bekliyor", (x): x is Onay => (ONAYLAR as readonly unknown[]).includes(x));
