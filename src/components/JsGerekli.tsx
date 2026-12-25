/**
 * Yalnız JavaScript kapalıyken görünen not (<noscript>). Hesaplayıcıların üstünde durur;
 * JS açıkken tarayıcı içeriği hiç çizmez, düzen ve yerleşim kayması etkilenmez.
 */
export function JsGerekli({ arac }: { arac: string }) {
  return (
    <noscript>
      <p className="mt-6 border-l-4 border-vurgu bg-kart px-4 py-3 text-sm" data-js-gerekli>
        <b>{arac} JavaScript gerektirir.</b> Tarayıcında JavaScript kapalı görünüyor; kutular bu yüzden hesap yapmaz.
        Oranlar ve kurallar bu sayfanın metninde ve kaynak bölümünde yazılı; asgari puanlar için{" "}
        <a className="underline" href="/asgari-puanlar/">asgari puanlar</a> sayfasına bakabilirsin.
      </p>
    </noscript>
  );
}
