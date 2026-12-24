import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";
/** Uygulama bildirimi (PWA, Google Play TWA). Simgeler public/simge altında. Kısayollar ve ekran görüntüleri sayfalar açılınca (Faz 2) eklenir. */
export default function manifest(): MetadataRoute.Manifest {
  const b = SITE.base;
  return {
    id: `${b}/`, name: `${SITE.name} – ALES Rehberi`, short_name: "Lisansüstü", lang: "tr", dir: "ltr",
    description: "ALES ve lisansüstü başvuru için resmî kaynaklara dayalı bağımsız rehber.",
    start_url: `${b}/?kaynak=pwa`, scope: `${b}/`, display: "standalone", background_color: "#FAF7F2", theme_color: "#5B2167", categories: ["education"],
    icons: [
      { src: `${b}/simge/192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${b}/simge/512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${b}/simge/maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
