// Klavye ve ekran okuyucu akışı (Yenileme 21). ALES'te arama ve tercih listesi yok; karşılığı olan akış:
// menüden hesaplayıcıya git → kadro türünü ok tuşuyla seç → puanları yaz → sonuç aria-live bölgesinde duyurulur
// → kaynak (dış) bağlantıya ulaş; aynısı lisansüstü puanı için. Her odakta görünür odak göstergesi aranır.
// Çalıştırma: npm run build && npm run test:klavye
import { test } from "node:test";
import assert from "node:assert/strict";
import { hazirla } from "./ortak.mjs";

function odakBilgisi() {
  const e = document.activeElement;
  if (!e || e === document.body) return { ad: "body", gorunur: true };
  const s = getComputedStyle(e);
  const cizgi = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
  const golge = s.boxShadow && s.boxShadow !== "none";
  // Satırın tamamını tıklanır yapan kartlarda halka ::after katmanına çizilir
  const katman = ["::after", "::before"].some((k) => { const x = getComputedStyle(e, k); return x.outlineStyle !== "none" && parseFloat(x.outlineWidth) > 0; });
  const ad = (e.getAttribute("aria-label") || e.id || e.textContent || e.tagName).trim().replace(/\s+/g, " ").slice(0, 50);
  return { ad, etiket: e.tagName, gorunur: cizgi || golge || katman };
}
async function tabla(sayfa, kosul, arg, hatalar, en = 120) {
  for (let i = 0; i < en; i++) {
    await sayfa.keyboard.press("Tab");
    const o = await sayfa.evaluate(odakBilgisi);
    if (!o.gorunur) hatalar.push(`odak halkası görünmüyor: ${o.etiket} "${o.ad}"`);
    if (await sayfa.evaluate(kosul, arg)) return i + 1;
  }
  throw new Error(`Tab ile ulaşılamadı: ${kosul.toString().slice(0, 120)}`);
}
const bosKutu = () => { const e = document.activeElement; return e?.matches("input.alan") && !e.value && !e.disabled; };
const canliMetin = () => [...document.querySelectorAll('[aria-live="polite"]')].map((e) => e.textContent).join("|");

test("klavye: menü → kadro puanı → lisansüstü puanı", { timeout: 120_000 }, async (t) => {
  const h = await hazirla(t);
  if (!h) return;
  const hatalar = [];
  try {
    const bag = await h.tarayici.newContext({ viewport: { width: 1280, height: 900 } });
    await bag.addInitScript(() => localStorage.setItem("ales:cerez", '"gerekli"'));
    const s = await bag.newPage();
    await s.goto(`${h.kok}/`, { waitUntil: "load" });

    // Menüden kadro puanına
    await tabla(s, (h) => document.activeElement?.getAttribute("href") === h && !!document.activeElement.closest("header"), "/kadro-puani/", hatalar, 30);
    await s.keyboard.press("Enter");
    await s.waitForURL(/\/kadro-puani\/$/);
    await s.waitForSelector("input.alan");

    // Kadro türü: radyo grubunda ok tuşu
    await tabla(s, () => document.activeElement?.matches('input[type="radio"]'), null, hatalar, 60);
    const ilk = await s.evaluate(() => document.activeElement.checked);
    await s.keyboard.press("ArrowDown");
    assert.ok(await s.evaluate(() => document.activeElement.matches('input[type="radio"]') && document.activeElement.checked), "ok tuşu kadro türünü seçmeli");
    await s.keyboard.press("ArrowUp");
    assert.ok(ilk !== undefined);

    // Puanlar: boş kutulara sırayla yaz, sonuç canlı bölgede değişsin
    const once = await s.evaluate(canliMetin);
    for (const p of ["75", "70", "80", "70"]) {
      try { await tabla(s, bosKutu, null, hatalar, 15); } catch { break; }
      await s.keyboard.type(p);
    }
    await s.waitForFunction((o) => [...document.querySelectorAll('[aria-live="polite"]')].map((e) => e.textContent).join("|") !== o, once);
    assert.match(await s.evaluate(canliMetin), /\d+,\d+|\d{2}/, "sonuç puanı canlı bölgede yazmalı");

    // Dış kaynak bağlantısı klavyeyle ulaşılabilir ve yeni sekmede açılır
    await s.evaluate(() => document.querySelector("input.alan")?.focus());
    await tabla(s, () => document.activeElement?.matches("a[data-dis]"), null, hatalar, 40);
    assert.equal(await s.evaluate(() => document.activeElement.target), "_blank");

    // Lisansüstü puanı
    await s.goto(`${h.kok}/lisansustu-puani/`, { waitUntil: "load" });
    await s.waitForSelector("input.alan");
    const once2 = await s.evaluate(canliMetin);
    await tabla(s, bosKutu, null, hatalar, 60);
    await s.keyboard.type("80");
    await tabla(s, bosKutu, null, hatalar, 10);
    await s.keyboard.type("50");
    await s.waitForFunction((o) => [...document.querySelectorAll('[aria-live="polite"]')].map((e) => e.textContent).join("|") !== o, once2);
    await bag.close();
  } finally { await h.kapat(); }
  assert.deepEqual([...new Set(hatalar)], []);
});
