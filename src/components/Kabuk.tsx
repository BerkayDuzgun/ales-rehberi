"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { MENU, REKLAM } from "@/lib/site";
import { useOnay, yaz } from "@/lib/store";
import { BrandLogo } from "./BrandLogo";

/** Ay ve güneş simgeleri (lucide çizimleri, satır içi: tek kullanım için kütüphane yüklenmez) */
const SVG = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const Moon = ({ className }: { className: string }) => <svg {...SVG} className={className}><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>;
const Sun = ({ className }: { className: string }) => <svg {...SVG} className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>;

const abonesiz = () => () => {};
const useHazir = () => useSyncExternalStore(abonesiz, () => true, () => false);
function temaDegistir() {
  const yeni = document.documentElement.dataset.tema === "koyu" ? "acik" : "koyu";
  document.documentElement.dataset.tema = yeni;
  yaz("tema", yeni);
}
function temaAbone(f: () => void) {
  const g = new MutationObserver(f);
  g.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
  return () => g.disconnect();
}
const useKoyu = () => useSyncExternalStore(temaAbone, () => document.documentElement.dataset.tema === "koyu", () => null);
const etkin = (yol: string, h: string) => (h === "/" ? yol === "/" : yol.startsWith(h));

/** Dergi başlığı: kâğıt zemin, logo ve tema düğmesi; altında çift çizgi ve kayan bölüm menüsü */
export function UstCubuk() {
  const yol = usePathname(), koyu = useKoyu(), menu = useRef<HTMLElement>(null);
  // Dar ekranda seçili bölüm sağda kalıyorsa menüyü yalnız yatayda kaydır (sayfa dikeyde oynamaz)
  useEffect(() => {
    const n = menu.current, e = n?.querySelector<HTMLElement>("[aria-current=page]");
    if (n && e && e.offsetLeft + e.offsetWidth > n.scrollLeft + n.clientWidth - 48) n.scrollLeft = e.offsetLeft - 16;
  }, [yol]);
  return (
    <header className="yazdirma">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 pt-3">
        <Link href="/" className="mr-auto flex min-h-12 items-center" aria-label="Lisansüstü Yolu ALES ana sayfa"><BrandLogo dekoratif /></Link>
        <button className="btn px-0 text-soluk hover:text-metin" onClick={temaDegistir} aria-label="Açık veya koyu görünüme geç" aria-pressed={koyu ?? undefined}>
          <Moon className="ikon-acik" /><Sun className="ikon-koyu" /></button>
      </div>
      <div className="cift-cizgi mx-auto max-w-5xl px-4">
        <nav ref={menu} aria-label="Ana menü" className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none] max-md:pr-12 max-md:[mask-image:linear-gradient(to_right,#000_82%,transparent)]">
          {MENU.map(([h, a]) => {
            const e = etkin(yol, h);
            return <Link key={h} href={h} aria-current={e ? "page" : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center border-b-2 px-2 text-sm font-semibold ${e ? "border-vurgu text-metin" : "border-transparent text-soluk hover:text-metin"}`}>{a}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}

export function CerezBandi() {
  // Bant HTML'in içinde gelir; daha önce yanıtlayanlarda baştan gizlidir (yerleşim betiği <html data-onay> yazar)
  const onay = useOnay(), hazir = useHazir();
  if (hazir && onay !== "bekliyor") return null;
  return (
    <div role="region" aria-label="Çerez bilgilendirmesi" data-cerez-bandi
      className={`yazdirma fixed inset-x-2 bottom-[calc(.5rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-2xl rounded-kose border border-metin bg-kart px-3 py-1.5 md:bottom-4 ${REKLAM ? "" : "flex flex-wrap items-center gap-x-3"}`}>
      <p className="min-w-0 flex-1 basis-48 text-sm leading-snug">{/* Dar ekranda tek satır: bant içeriği daha az örter */}
        {REKLAM ? <><span className="max-sm:hidden">Ayarların bu cihazda saklanır. </span>Reklam çerezleri yalnızca onayınla çalışır.</>
          : <><span className="max-sm:hidden">Ayarların bu cihazda kalır; takip</span><span className="sm:hidden">Takip</span> çerezi yok.</>}{" "}
        <Link className="inline-flex min-h-11 items-center underline" href="/cerez-politikasi/">Ayrıntılar</Link></p>
      <div className={REKLAM ? "mt-1 mb-1.5 flex gap-2" : "shrink-0"}>{REKLAM
        ? <><button className="btn-sade flex-1" onClick={() => yaz("cerez", "gerekli")}>Reddet</button><button className="btn-sade flex-1" onClick={() => yaz("cerez", "kabul")}>Kabul et</button></>
        : <button className="btn-sade" onClick={() => yaz("cerez", "gerekli")}>Anladım</button>}</div>
    </div>
  );
}

export function OnayiSifirla() {
  return <button className="btn-sade" onClick={() => { yaz("cerez", "bekliyor"); location.reload(); }}>Çerez tercihimi yeniden sor</button>;
}
