"use client";
import { useId, useState } from "react";
import { sayiYaz } from "@/lib/bicim";
import { hamPuan } from "@/lib/hesap";

/**
 * Yalnızca ham puan (net): doğru − yanlış ÷ 4 (kılavuz md. 3.9). ALES puanı hesaplanmaz:
 * standart puana çevirmek için oturumun ortalaması ve standart sapması gerekir, ÖSYM bunları yayımlamıyor.
 */
export function NetHesap({ soru }: { soru: { sayisal: number; sozel: number } }) {
  const [d, setD] = useState<Record<string, string>>({});
  const id = useId();
  const testler = [["sayisal", "Sayısal test", soru.sayisal], ["sozel", "Sözel test", soru.sozel]] as const;
  return (
    <div id="net-hesapla" className="kagit not-prose my-6 scroll-mt-4 p-4 sm:p-5">
      <p className="mb-3 font-serif text-lg font-semibold">Net hesapla</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {testler.map(([k, ad, n]) => {
          const dg = sayi(d[`${k}d`]), yn = sayi(d[`${k}y`]);
          const hata = dg === undefined || yn === undefined || (dg ?? 0) + (yn ?? 0) > n;
          const net = !hata && dg !== null && yn !== null ? hamPuan(dg!, yn!) : null;
          return (
            <fieldset key={k}>
              <legend className="mb-1 font-semibold">{ad} <span className="font-normal text-soluk">({n} soru)</span></legend>
              <div className="grid grid-cols-2 gap-2">
                {(["d", "y"] as const).map((t) => (
                  <div key={t}>
                    <label htmlFor={`${id}-${k}${t}`} className="mb-1 block text-sm">{t === "d" ? "Doğru" : "Yanlış"}</label>
                    <input id={`${id}-${k}${t}`} className="alan rakam" inputMode="numeric" autoComplete="off" value={d[`${k}${t}`] ?? ""}
                      aria-invalid={hata || undefined} onChange={(e) => setD({ ...d, [`${k}${t}`]: e.target.value })} />
                  </div>
                ))}
              </div>
              <p aria-live="polite" className="mt-2">
                {hata ? <span className="text-sm font-semibold text-uyari">Doğru ve yanlış tam sayı olmalı; toplamları en fazla {n}.</span>
                  : <>Net: <strong className="rakam font-serif text-2xl">{net === null ? "—" : sayiYaz(net)}</strong></>}
              </p>
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}
/** Boş → null, geçersiz → undefined */
function sayi(s: string | undefined): number | null | undefined {
  const t = (s ?? "").trim();
  if (!t) return null;
  return /^\d{1,3}$/.test(t) ? Number(t) : undefined;
}
