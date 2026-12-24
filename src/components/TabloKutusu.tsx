import type { ReactNode } from "react";

/** Dar ekranda yatay kayan tablo kabı: klavyeyle odaklanıp ok tuşlarıyla kaydırılabilir (axe scrollable-region-focusable) */
export function TabloKutusu({ ad, children }: { ad: string; children: ReactNode }) {
  return <div role="region" aria-label={ad} tabIndex={0} className="overflow-x-auto">{children}</div>;
}
