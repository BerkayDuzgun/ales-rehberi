"use client";
import { useEffect, useId, useState } from "react";
import { tarihYaz } from "@/lib/bicim";
import { gunFarki, isoGecerliMi, yilEkle } from "@/lib/hesap";

/**
 * ALES geçerlilik süresi: sonuçların açıklandığı tarihten itibaren `yil` yıl (kılavuz md. 1.5, yönetmelik md. 5).
 * Sonuç tarihini kullanıcı girer (2026 oturumlarının sonuç tarihi kılavuzda yok); 2027 oturumları takvimden seçilebilir.
 * "Bugün" yalnızca tarayıcıda hesaplanır: sunucu çıktısı tarihten bağımsız kalır.
 */
export function GecerlilikHesap({ yil, hazir }: { yil: number; hazir: { ad: string; tarih: string }[] }) {
  const [sonuc, setSonuc] = useState(""), [basvuru, setBasvuru] = useState(""), [bugun, setBugun] = useState<string | null>(null);
  const id = useId();
  useEffect(() => {
    const d = new Date();
    setBugun(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);
  const gecerli = isoGecerliMi(sonuc), bitis = gecerli ? yilEkle(sonuc, yil) : null;
  const durum = (gun: string) => {
    if (gunFarki(sonuc, gun) < 0) return { iyi: false, metin: `puan henüz yok (sonuç ${tarihYaz(sonuc)} tarihinde açıklanır)` };
    const f = gunFarki(gun, bitis!);
    if (f > 0) return { iyi: true, metin: `geçerli (bitişe ${f.toLocaleString("tr-TR")} gün var)` };
    if (f === 0) return { iyi: null, metin: "geçerliliğin son günü: kurumla mutlaka teyit et" };
    return { iyi: false, metin: `süresi dolmuş (${(-f).toLocaleString("tr-TR")} gün önce)` };
  };
  return (
    <div className="kagit p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-s`} className="mb-1 block font-semibold">Sonucun açıklandığı tarih</label>
          <input id={`${id}-s`} type="date" className="alan" value={sonuc} min="2000-01-01" max="2100-12-31" onChange={(e) => setSonuc(e.target.value)} aria-describedby={`${id}-sa`} />
          <p id={`${id}-sa`} className="mt-1 text-sm text-soluk">Sonuç belgende ya da ÖSYM duyurusunda yazar; sınav tarihi değil.</p>
        </div>
        <div>
          <label htmlFor={`${id}-b`} className="mb-1 block font-semibold">Başvuru son günü <span className="font-normal text-soluk">(isteğe bağlı)</span></label>
          <input id={`${id}-b`} type="date" className="alan" value={basvuru} min="2000-01-01" max="2100-12-31" onChange={(e) => setBasvuru(e.target.value)} />
          <p className="mt-1 text-sm text-soluk">Başvuracağın ilanın son günü: o gün puanın geçerli mi?</p>
        </div>
      </div>
      {hazir.length > 0 && (
        <div className="mt-4">
          <p className="mb-1 text-sm text-soluk">2027 oturumları (ÖSYM takvimindeki sonuç tarihleri):</p>
          <div className="flex flex-wrap gap-2">
            {hazir.map((h) => <button key={h.ad} type="button" className={`btn-sade ${sonuc === h.tarih ? "border-marka text-marka" : ""}`} aria-pressed={sonuc === h.tarih} onClick={() => setSonuc(h.tarih)}>{h.ad}</button>)}
          </div>
        </div>
      )}
      <div aria-live="polite" className="mt-6 border-t border-cizgi pt-4">
        {bitis ? (
          <>
            <p className="ust">Geçerlilik bitişi</p>
            <p className="mt-1 font-serif text-3xl font-semibold tabular-nums">{tarihYaz(bitis, true)}</p>
            <p className="mt-1 text-soluk">{tarihYaz(sonuc)} + {yil} yıl</p>
            <ul className="mt-3 space-y-1">
              {bugun && <li>Bugün: <Durum {...durum(bugun)} /></li>}
              {isoGecerliMi(basvuru) && <li>Başvuru son gününde ({tarihYaz(basvuru)}): <Durum {...durum(basvuru)} /></li>}
            </ul>
          </>
        ) : <p className="text-soluk">{sonuc ? "Geçerli bir tarih gir." : "Sonuç tarihini girince bitiş tarihi burada görünür."}</p>}
      </div>
    </div>
  );
}

function Durum({ iyi, metin }: { iyi: boolean | null; metin: string }) {
  return <strong className={iyi === true ? "text-basari" : iyi === false ? "text-uyari" : "text-vurgu-metin"}>{metin}</strong>;
}
