/**
 * Lisansüstü Yolu amblemi: "Yolu" ailesinin ortak fikri (alttan birbirine yaklaşan iki yüz, aradan yukarı açılan yol),
 * ALES uyarlamasında üstte bir lento ile kapıya dönüşür: lisanstan sonraki eşik.
 * Sol yüz ve lento mürdüm, sağ yüz hardal. Koordinatlar elle yazıldı (viewBox 0 0 32 32);
 * public/favicon.svg ve public/simge/*.png aynı path'leri kullanır: burayı değiştirirsen onları da yeniden üret.
 */
export const AMBLEM_VIEWBOX = "0 0 32 32";
export const AMBLEM_PATHS = [
  { d: "M4 4H28V7.5H4Z", rol: "ana" }, // lento
  { d: "M5.5 10.5H11L13.5 28.5H8Z", rol: "ana" }, // sol yüz
  { d: "M21 10.5H26.5L24 28.5H18.5Z", rol: "vurgu" }, // sağ yüz
] as const;

type Zemin = "acik" | "koyu";
export const AMBLEM_RENK: Record<Zemin, { ana: string; vurgu: string }> = {
  acik: { ana: "#5B2167", vurgu: "#A16207" },
  koyu: { ana: "#F3EEE6", vurgu: "#E2B04A" },
};

function Amblem({ zemin, className }: { zemin: Zemin; className?: string }) {
  return (
    <svg viewBox={AMBLEM_VIEWBOX} aria-hidden="true" focusable="false" className={className}>
      {AMBLEM_PATHS.map((p) => <path key={p.d} d={p.d} fill={AMBLEM_RENK[zemin][p.rol]} />)}
    </svg>
  );
}

/** Tam logo: amblem + "Lisansüstü Yolu" (Fraunces) + hardal çizgili "ALES" etiketi. Tema renkleri CSS'ten gelir. */
export function BrandLogo({ dekoratif = false }: { /** Yanında site adı zaten okunan yerlerde ekran okuyucudan gizler */ dekoratif?: boolean }) {
  const erisim = dekoratif ? { "aria-hidden": true as const } : { role: "img", "aria-label": "Lisansüstü Yolu" };
  return (
    <span {...erisim} className="inline-flex items-center gap-2.5">
      <Amblem zemin="acik" className="ikon-acik size-8 shrink-0" />
      <Amblem zemin="koyu" className="ikon-koyu size-8 shrink-0" />
      <span className="font-serif text-[21px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap text-metin">Lisansüstü Yolu</span>{" "}
      <span className="shrink-0 border-b-2 border-vurgu pb-0.5 text-[11px] leading-none font-bold tracking-[.16em] text-soluk">ALES</span>
    </span>
  );
}
