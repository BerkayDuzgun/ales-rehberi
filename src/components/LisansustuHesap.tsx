"use client";
import { useId, useState } from "react";
import { sayiYaz } from "@/lib/bicim";
import { lisansustuPuan, puanOku } from "@/lib/hesap";

/**
 * Lisansüstü başvuru puanı. Kılavuz md. 1.7: üniversite ALES'in ağırlığını (%50'den az olmamak üzere) ilanda duyurur;
 * diğer bileşenleri ve oranlarını da ilan belirler. Bu yüzden ağırlıkların hepsini kullanıcı girer, araç yalnızca toplar ve denetler.
 */
export interface LisansustuVeri { alesAgirligiEnAz: number; yuksekLisans: number; lisanslaDoktora: number }
type Program = "yl" | "doktoraLisans" | "tezsiz";
type Alan = "ales" | "lisans" | "dil" | "mulakat";

const SATIR: { k: Alan; ad: string; acik: string }[] = [
  { k: "ales", ad: "ALES puanı", acik: "Programın puan türündeki puanın (sayısal, sözel ya da eşit ağırlık)." },
  { k: "lisans", ad: "Lisans mezuniyet notu (100'lük)", acik: "İlan 4'lük notun 100'lük karşılığını istiyorsa çevrilmiş notu yaz." },
  { k: "dil", ad: "Yabancı dil puanı", acik: "İlan yabancı dil puanını hesaba katıyorsa." },
  { k: "mulakat", ad: "Mülakat / bilim sınavı", acik: "Üniversitenin kendi yaptığı sınav varsa." },
];

export function LisansustuHesap({ veri }: { veri: LisansustuVeri }) {
  const id = useId();
  const [program, setProgram] = useState<Program>("yl");
  const [puan, setPuan] = useState<Partial<Record<Alan, string>>>({});
  const [agirlik, setAgirlik] = useState<Partial<Record<Alan, string>>>({ ales: String(veri.alesAgirligiEnAz) });

  const p = Object.fromEntries(SATIR.map(({ k }) => [k, puanOku(puan[k] ?? "")])) as Record<Alan, number | null>;
  const w = Object.fromEntries(SATIR.map(({ k }) => [k, puanOku(agirlik[k] ?? "")])) as Record<Alan, number | null>;
  const hatali = (x: number | null) => x !== null && Number.isNaN(x);
  const temiz = (x: number | null) => (x === null || Number.isNaN(x) ? null : x);
  const sonuc = lisansustuPuan(SATIR.map(({ k }) => ({ puan: temiz(p[k]), agirlik: temiz(w[k]) })));
  const herhangiHata = SATIR.some(({ k }) => hatali(p[k]) || hatali(w[k]));
  const alesW = temiz(w.ales), alesP = temiz(p.ales);
  // Tezsiz yüksek lisansta senato ALES istemeyebilir (md. 1.7); %50 alt sınırı ALES aranan programlarda denetlenir
  const alesAz = program !== "tezsiz" && alesW !== null && alesW < veri.alesAgirligiEnAz;
  const lisansP = temiz(p.lisans), lisansKucuk = lisansP !== null && lisansP > 0 && lisansP <= 5;
  const esik = program === "yl" ? veri.yuksekLisans : program === "doktoraLisans" ? veri.lisanslaDoktora : null;
  const kullanilan = SATIR.filter(({ k }) => (temiz(w[k]) ?? 0) > 0);

  return (
    <div className="kagit p-4 sm:p-6">
      <fieldset>
        <legend className="mb-2 font-semibold">Başvurduğun program</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {([["yl", "Tezli yüksek lisans ya da yüksek lisansla doktora"], ["doktoraLisans", "Lisans diplomasıyla doktora"], ["tezsiz", "Tezsiz yüksek lisans"]] as const).map(([k, ad]) => (
            <label key={k} className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-kose border p-3 ${program === k ? "border-marka bg-marka-zemin" : "border-cizgi"}`}>
              <input type="radio" name={`${id}-p`} className="mt-1 size-4 shrink-0" checked={program === k} onChange={() => setProgram(k)} />
              <span className="font-semibold">{ad}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-5 text-sm text-soluk">Puanı ve ilandaki oranı (%) yaz. Oranı boş bıraktığın satır hesaba girmez; oranların toplamı 100 olmalı.</p>
      <div className="mt-3 max-w-xl space-y-4">
        {SATIR.map(({ k, ad, acik }) => (
          <div key={k} className="grid grid-cols-[1fr_6.5rem] gap-x-3 gap-y-1">
            <label htmlFor={`${id}-${k}`} className="font-semibold">{ad}</label>
            <label htmlFor={`${id}-${k}-w`} className="text-sm font-semibold"><span className="sr-only">{ad} </span>Oran (%)</label>
            <input id={`${id}-${k}`} className="alan rakam" inputMode="decimal" autoComplete="off" placeholder="0–100" value={puan[k] ?? ""}
              aria-invalid={hatali(p[k]) || undefined} aria-describedby={`${id}-${k}-a`} onChange={(e) => setPuan({ ...puan, [k]: e.target.value })} />
            <input id={`${id}-${k}-w`} className="alan rakam" inputMode="decimal" autoComplete="off" placeholder="%" value={agirlik[k] ?? ""}
              aria-invalid={hatali(w[k]) || (k === "ales" && alesAz) || undefined} aria-describedby={`${id}-${k}-a`} onChange={(e) => setAgirlik({ ...agirlik, [k]: e.target.value })} />
            <p id={`${id}-${k}-a`} className={`col-span-2 text-sm ${hatali(p[k]) || hatali(w[k]) || (k === "ales" && alesAz) || (k === "lisans" && lisansKucuk) ? "font-semibold text-uyari" : "text-soluk"}`}>
              {hatali(p[k]) || hatali(w[k]) ? "Puan ve oran 0 ile 100 arasında bir sayı olmalı."
                : k === "lisans" && lisansKucuk ? "Bu 4'lük ya da 5'lik not gibi görünüyor; ilan 100'lük not istiyorsa çevrilmiş notu yaz."
                : k === "ales" && alesAz ? `ALES'in oranı %${veri.alesAgirligiEnAz}'den az olamaz (kılavuz md. 1.7); ilandaki oranı kontrol et.` : acik}
            </p>
          </div>
        ))}
      </div>

      <div aria-live="polite" className="mt-6 border-t border-cizgi pt-4">
        <p className="ust">Başvuru puanı</p>
        <p className="mt-1 font-serif text-4xl font-semibold"><span className="rakam">{sonuc.puan === null || alesAz ? "—" : sayiYaz(sonuc.puan)}</span></p>
        {kullanilan.length > 0 && <p className="mt-1 text-sm">{kullanilan.map(({ k, ad }) => `%${sayiYaz(temiz(w[k])!)} ${k === "ales" ? "ALES" : ad.replace(/ \(.*\)$/, "").toLocaleLowerCase("tr")}`).join(" + ")}</p>}
        <p className="mt-1 text-sm text-soluk">
          {herhangiHata ? "Hatalı alanları düzeltince hesaplanır."
            : alesAz ? `ALES'in oranı en az %${veri.alesAgirligiEnAz} olmalı (kılavuz md. 1.7); ilandaki oranı düzeltince hesaplanır.`
            : sonuc.toplamAgirlik !== 100 ? `Oranların toplamı şu an %${sayiYaz(sonuc.toplamAgirlik)}; 100 olunca hesaplanır.`
            : sonuc.puan === null ? "Oranını yazdığın her satırın puanını da gir."
            : "Sıralamayı ve kesin sonucu üniversite ilandaki yönteme göre belirler."}
        </p>
        {alesP !== null && (
          <p className="mt-3">
            {esik === null
              ? <>Tezsiz yüksek lisansta ALES şartını ve asgari puanı senato belirler; ilana bak.</>
              : <>ALES en az {esik}: <strong className={alesP >= esik ? "text-basari" : "text-uyari"}>{alesP >= esik ? "karşılanıyor" : "karşılanmıyor"}</strong></>}
          </p>
        )}
      </div>
    </div>
  );
}
