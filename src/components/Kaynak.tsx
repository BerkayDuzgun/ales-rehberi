import type { ReactNode } from "react";

/** Sayfa altındaki kaynak kutusu: dergi dipnotu gibi, ince üst çizgi */
export function Kaynak({ children }: { children: ReactNode }) {
  return (
    <aside aria-label="Kaynaklar" className="mt-10 border-t border-metin pt-3 text-sm text-soluk">
      <p className="mb-1 text-xs font-semibold tracking-[.14em] uppercase">Kaynak</p>
      <div className="[&_li]:mb-1 [&_ul]:list-none [&_ul]:pl-0">{children}</div>
    </aside>
  );
}
