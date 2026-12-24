// node --import ./tests/ts-yukle.mjs --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { agirlikli, gunFarki, hamPuan, isoGecerliMi, lisansustuPuan, puanOku, yilEkle } from "../src/lib/hesap.ts";
import { aralikYaz, sayiYaz, tarihYaz } from "../src/lib/bicim.ts";
import ales from "../public/data/ales.json" with { type: "json" };

test("yılEkle: 5 yıl, artık yıl sınırı", () => {
  assert.equal(yilEkle("2027-05-07", 5), "2032-05-07");
  assert.equal(yilEkle("2024-02-29", 5), "2029-02-28");
  assert.equal(yilEkle("2024-02-29", 4), "2028-02-29");
});
test("gün farkı ve tarih denetimi", () => {
  assert.equal(gunFarki("2027-01-01", "2027-12-31"), 364);
  assert.equal(gunFarki("2027-03-01", "2027-02-28"), -1);
  assert.ok(isoGecerliMi("2027-02-28")); assert.ok(!isoGecerliMi("2027-02-29")); assert.ok(!isoGecerliMi("27-2-1"));
});
test("puanOku: boş null, aralık dışı NaN, virgül", () => {
  assert.equal(puanOku(""), null); assert.equal(puanOku("72,5"), 72.5); assert.ok(Number.isNaN(puanOku("101"))); assert.ok(Number.isNaN(puanOku("a")));
});
test("yönetmelik ağırlıklarıyla ön ve nihai değerlendirme (md. 10, 12)", () => {
  const d = ales.ogretimElemani.degerlendirme;
  // diğer kadrolar: ön ALES %60 + dil %40
  assert.equal(agirlikli(d.diger.on, { ales: 80, dil: 70 }), 76);
  // nihai: ALES %30, lisans %30, dil %10, giriş %30
  assert.equal(agirlikli(d.diger.nihai, { ales: 80, lisans: 70, dil: 60, giris: 50 }), 24 + 21 + 6 + 15);
  // MYO: ön ALES %70 + lisans %30; nihai ALES %35, lisans %30, giriş %35
  assert.equal(agirlikli(d.myo.on, { ales: 70, lisans: 80 }), 73);
  assert.equal(agirlikli(d.myo.nihai, { ales: 70, lisans: 80, giris: 60 }), 24.5 + 24 + 21);
  // eksik girdi → null
  assert.equal(agirlikli(d.diger.nihai, { ales: 80, lisans: 70, dil: 60 }), null);
  // 2026 md. 15/3 nihai: ALES %25, lisans %25, dil %20, yazılı %30
  assert.equal(agirlikli(d.oncelikliDoktora.nihai, { ales: 80, lisans: 80, dil: 80, yazili: 80 }), 80);
});
test("ham puan ve biçimler", () => {
  assert.equal(hamPuan(40, 8), 38);
  assert.equal(tarihYaz("2027-04-18", true), "18 Nisan 2027 Pazar");
  assert.equal(aralikYaz("2027-02-24", "2027-03-04"), "24 Şubat – 4 Mart 2027");
  assert.equal(aralikYaz("2027-10-12", "2027-10-20"), "12 – 20 Ekim 2027");
  assert.equal(sayiYaz(72.456), "72,46"); assert.equal(sayiYaz(70), "70"); assert.equal(sayiYaz(68.5), "68,5");
});

test("lisansüstü başvuru puanı: ağırlık toplamı 100 olmalı, boş ağırlık kullanılmaz", () => {
  // %60 ALES + %20 lisans + %20 mülakat: 0,6·80 + 0,2·70 + 0,2·90 = 48 + 14 + 18 = 80
  assert.equal(lisansustuPuan([{ puan: 80, agirlik: 60 }, { puan: 70, agirlik: 20 }, { puan: 90, agirlik: 20 }, { puan: null, agirlik: null }]).puan, 80);
  assert.deepEqual(lisansustuPuan([{ puan: 80, agirlik: 50 }, { puan: 70, agirlik: 30 }]), { toplamAgirlik: 80, puan: null });
  assert.equal(lisansustuPuan([{ puan: 80, agirlik: 50 }, { puan: null, agirlik: 50 }]).puan, null);
  assert.equal(lisansustuPuan([{ puan: 75, agirlik: 100 }, { puan: 10, agirlik: 0 }]).puan, 75);
  assert.equal(lisansustuPuan([{ puan: 60, agirlik: 33.3 }, { puan: 60, agirlik: 33.3 }, { puan: 60, agirlik: 33.4 }]).toplamAgirlik, 100);
  assert.equal(ales.lisansustuKilavuz.alesAgirligiEnAzYuzde, 50);
});
