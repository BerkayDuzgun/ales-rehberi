// 2027 ALES takvimi: public/data/ales.json (takvim2027) ham ÖSYM sayfasından (data/raw) bağımsız olarak yeniden okunur.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const ALES = JSON.parse(readFileSync(new URL("../public/data/ales.json", import.meta.url), "utf8"));
const T = ALES.takvim2027;
const ham = readFileSync(new URL(`../data/raw/${T.dosya}`, import.meta.url));
const VARLIK = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };
const hucre = ham.toString("utf8").replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, "\n")
  .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, v) => (v[0] === "#" ? String.fromCodePoint(v[1] === "x" ? parseInt(v.slice(2), 16) : +v.slice(1)) : VARLIK[v] ?? m))
  .split("\n").map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
const iso = (x) => `${x.slice(6, 10)}-${x.slice(3, 5)}-${x.slice(0, 2)}`;
/** Olay listesinde etiketten sonra "<tür> Tarihi:" ve tarihleri; tam bir kez */
function olay(etiket, tur) {
  const b = [];
  hucre.forEach((h, i) => { if (h === etiket && hucre[i + 1] === tur) b.push(hucre.slice(i + 2, i + 4).filter((x) => /^\d\d\.\d\d\.\d{4}( \d\d:\d\d)?$/.test(x)).map(iso)); });
  assert.equal(b.length, 1, `${etiket} ${tur}: ${b.length} kez`);
  return b[0];
}

test("ham dosya değişmemiş (SHA-256)", () => assert.equal(createHash("sha256").update(ham).digest("hex"), T.sha256));

test("2027 ALES tarihleri ham ÖSYM sayfasından yeniden okununca aynı", () => {
  assert.deepEqual(Object.keys(T.oturumlar), ["ALES/1", "ALES/2", "ALES/3"]);
  for (const [ad, o] of Object.entries(T.oturumlar)) {
    const e = `2027-${ad}`;
    assert.deepEqual(olay(e, "Başvuru Tarihi:"), [o.basvuru.baslangic, o.basvuru.bitis], e);
    assert.deepEqual(olay(e, "Geç Başvuru Tarihi:"), [o.gecBasvuruGunu, o.gecBasvuruGunu], e);
    assert.deepEqual(olay(e, "Sınav Tarihi:"), [o.sinavTarihi], e);
    assert.deepEqual(olay(e, "Sonuç Tarihi:").slice(0, 1), [o.sonucTarihi], e);
  }
});

test("sıradaki adım", async () => {
  const { siradaki } = await import("../src/lib/takvim.ts");
  const a = siradaki("2026-12-25");
  assert.deepEqual([a.adim.ad, a.durum, a.gun], ["2027-ALES/1 başvurusu", "gelecek", 61]);
  assert.equal(siradaki("2027-03-04").durum, "suruyor");
  assert.equal(siradaki("2027-03-05").adim.ad, "2027-ALES/1 geç başvurusu");
  assert.equal(siradaki("2027-12-18"), null);
});
