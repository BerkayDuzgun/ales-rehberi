"use client";
import { useSyncExternalStore } from "react";
import { bugunTR, siradaki } from "@/lib/takvim";

const abonesiz = () => () => {};
/** Sıradaki adım: gün istemcide okunur; statik HTML'de boş ama yüksekliği sabit (kayma olmaz, hidrasyon farkı olmaz) */
export function TakvimSiradaki() {
  const bugun = useSyncExternalStore(abonesiz, () => bugunTR(), () => "");
  const s = bugun ? siradaki(bugun) : undefined;
  let metin = "";
  if (s === null) metin = "2027 ALES oturumlarının hepsi geçti; 2028 tarihleri ÖSYM takviminde duyurulur.";
  else if (s) metin = s.durum === "suruyor"
    ? `${s.adim.ad} sürüyor (${s.adim.metin}). ${s.gun === 0 ? "Bugün son gün." : `Bitmesine ${s.gun} gün var.`}`
    : `${s.adim.ad}: ${s.adim.metin}${s.gun === 0 ? ", bugün." : `, ${s.gun} gün kaldı.`}`;
  return (
    <div className="mt-5 min-h-[7.5rem] sm:min-h-[5.5rem] max-w-2xl border-l-4 border-vurgu bg-vurgu-zemin px-4 py-3" data-siradaki data-js-yukleniyor>
      <p className="text-sm font-semibold text-soluk">Sıradaki adım</p>
      <p className="mt-1 font-serif text-lg font-semibold" aria-live="polite">{metin || " "}</p>
    </div>
  );
}
