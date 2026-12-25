"""public/data/ales.json denetimi: yapı, aralıklar, ağırlık toplamları, tarih sırası, Türkçe karakter, ham dosya özetleri.
Çalıştırma: py -3 -I scripts/validate_data.py   (hata varsa 1 ile çıkar)
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

KOK = Path(__file__).resolve().parent.parent
V = json.loads((KOK / "public" / "data" / "ales.json").read_text(encoding="utf-8"))
hatalar: list[str] = []
sayac = 0


def ok(kosul: bool, mesaj: str) -> None:
    global sayac
    sayac += 1
    if not kosul:
        hatalar.append(mesaj)


def gun(s: str) -> date:
    return date.fromisoformat(s)


# 1. Ham dosyalar: özetler dosyalarla aynı
for k in V["kaynaklar"] + V["ogretimElemani"]["belgeler"] + [V["takvim2027"]]:
    p = KOK / "data" / "raw" / k["dosya"]
    ok(p.exists() and hashlib.sha256(p.read_bytes()).hexdigest() == k["sha256"], f"özet tutmuyor: {k['dosya']}")

# 2. Sınav yapısı
s = V["sinav"]
ok(s["testler"] == {"sayisal": 50, "sozel": 50}, "soru sayıları")
ok(0 < s["sureDakika"] <= 300 and re.fullmatch(r"\d\d:\d\d", s["baslangicSaati"]) is not None, "süre/saat")
ok(s["gecerlilikYil"] == V["ogretimElemani"]["md5"]["gecerlilikYil"] == 5, "geçerlilik kılavuz ve yönetmelikte 5 yıl")
ok(s["basariPuaniKadro"] == V["ogretimElemani"]["md5"]["basariPuani"] == V["ogretimElemani"]["md6"]["alesEnAz"] == 70, "kadro başarı puanı 70")

# 3. Puanlama: her puan türünde ağırlık toplamı 1, sayısal/sözel ayna
a = V["puanlama"]["agirliklar"]
for pt, w in a.items():
    ok(abs(w["sayisal"] + w["sozel"] - 1) < 1e-9, f"{pt} ağırlık toplamı")
ok(a["SAY"]["sayisal"] == a["SOZ"]["sozel"] and a["SAY"]["sozel"] == a["SOZ"]["sayisal"], "SAY/SÖZ ayna")
ok(V["puanlama"]["standartPuan"] == {"ortalama": 50, "standartSapma": 10}, "standart puan")
# Dönüşüm formülü: AP = B iken 100, AP = X + S/2 iken 70 (formülün iç tutarlılığı)
f = lambda ap, x, sd, b: 70 + 30 * (2 * (ap - x) - sd) / (2 * (b - x) - sd)  # noqa: E731
ok(abs(f(90, 50, 10, 90) - 100) < 1e-9 and abs(f(55, 50, 10, 90) - 70) < 1e-9, "formül uç değerleri")

# 4. Oturum tarihleri: başvuru < ücret son gün < geç başvuru < sınav; oturumlar sıralı
onceki = date(2026, 1, 1)
for ad, o in V["oturumlar2026"].items():
    b0, b1 = gun(o["basvuru"]["baslangic"]), gun(o["basvuru"]["bitis"])
    ok(onceki < b0 <= b1 < gun(o["ucretSonGun"]) < gun(o["gecBasvuruGunu"]) < gun(o["sinavTarihi"]), f"{ad} tarih sırası")
    ok(gun(o["sinavTarihi"]).weekday() == 6, f"{ad} sınav pazar günü değil")
    ok(o["sonucTarihi"] is None, f"{ad} sonuç tarihi kılavuzda yok, null olmalı")
    onceki = gun(o["sinavTarihi"])
t = V["takvim2027"]["oturumlar"]
onceki = date(2026, 12, 31)
for ad, o in t.items():
    ok(onceki < gun(o["sinavTarihi"]) < gun(o["sonucTarihi"]), f"2027 {ad} tarih sırası")
    ok(gun(o["sinavTarihi"]).weekday() == 6, f"2027 {ad} sınav pazar günü değil")
    ok(o["basvuru"] is not None, f"2027 {ad} başvuru")
    if o["basvuru"]:
        ok(gun(o["basvuru"]["baslangic"]) <= gun(o["basvuru"]["bitis"]) < gun(o["gecBasvuruGunu"]) < gun(o["sinavTarihi"]), f"2027 {ad} başvuru sırası")
    onceki = gun(o["sinavTarihi"])

# 5. Lisansüstü eşikleri: 0–100, mantıklı sıra
lu = V["lisansustuKilavuz"]
ok(lu["yuksekLisansVeDoktora"] < lu["lisanslaDoktora"] <= 100, "YL/doktora < lisansla doktora")
ok(lu["uzmanlikMezunuSenatoAraligi"][0] < lu["uzmanlikMezunuSenatoAraligi"][1] <= 100, "uzmanlık aralığı")
ok(lu["sanattaYeterlikSozel"]["yuksekLisansla"] < lu["sanattaYeterlikSozel"]["lisansla"], "sanatta yeterlik")
ok(lu["yonetmelikKarsilastirmasi"] == "tutarli", "lisansüstü yönetmelik karşılaştırması 'tutarli' olmalı")

# 6b. Lisansüstü yönetmeliği: ham PDF'in özeti ve eşiklerin ikinci okuması (pymupdf; derleme pdftotext kullanır)
luy = V["lisansustuYonetmelik"]
lp = KOK / "data" / "raw" / luy["dosya"]
ok(lp.exists() and hashlib.sha256(lp.read_bytes()).hexdigest() == luy["sha256"], "lisansüstü yönetmelik PDF özeti")
try:
    import pymupdf  # type: ignore
except ImportError:
    pymupdf = None
    print("uyarı: pymupdf yok, yönetmeliğin ikinci okuması atlandı")
if pymupdf and lp.exists():
    t = re.sub(r"\s+", " ", "".join(sf.get_text() for sf in pymupdf.open(lp)).replace("\u2019", "'").replace("\u2013", "-"))
    md = {int(x.group(1)): x.group(0) for x in re.finditer(r"MADDE (\d+) - .*?(?= MADDE \d+ - |$)", t)}
    def oku(n: int, desen: str) -> list[int]:
        return [int(x) for x in re.findall(desen, md.get(n, ""))]
    ok(oku(5, r"puan türünde (\d+) puandan az olmamak üzere") == [luy["yuksekLisansAlesEnAz"]], "2. okuma md. 5/1")
    uz = re.search(r"(\d+)'ten düşük (\d+)'ten fazla", md.get(5, ""))
    ok(bool(uz) and [int(x) for x in uz.groups()] == luy["uzmanlikMezunuSenatoAraligi"], "2. okuma md. 5/5")
    # md. 16/1'de üç bent: (a) tezli YL, (b) tıp vb. on yarıyıllık lisans, (c) lisans derecesiyle
    d16 = oku(16, r"ALES'ten başvurduğu programın puan türünde (\d+) puandan")
    ok(len(d16) == 3 and d16[0] == luy["doktoraYuksekLisanslaAlesEnAz"] and d16[2] == luy["doktoraLisanslaAlesEnAz"], "2. okuma md. 16/1-a ve 1-c")
    ok(oku(16, r"4 üzerinden en az (\d+) veya") == [luy["doktoraLisanslaGnoEnAz4luk"]], "2. okuma md. 16/1-c GNO")
    ok(oku(25, r"sözel puan türünde en az (\d+) puandan") == [luy["sanattaYeterlikSozel"]["yuksekLisansla"], luy["sanattaYeterlikSozel"]["lisansla"]], "2. okuma md. 25/1")
    ok(sorted(set(oku(5, r"%\s?(\d+)'den az") + oku(16, r"%\s?(\d+)'den az") + oku(25, r"%\s?(\d+)'den az"))) == sorted(set(luy["agirlikEnAzYuzde"].values())), "2. okuma ALES ağırlığı")
    ok("RG-6/3/2026-33188" in md.get(16, "") and "öncelikli alanlarındaki doktora" in md.get(16, ""), "2. okuma md. 16/7")

# 6. Öğretim elemanı değerlendirme ağırlıkları: her aşamada toplam 100
oe = V["ogretimElemani"]
for ad, k in oe["degerlendirme"].items():
    for asama in ("on", "nihai"):
        ok(sum(k[asama].values()) == 100, f"{ad} {asama} toplamı {sum(k[asama].values())}")
ok("dil" not in oe["degerlendirme"]["myo"]["nihai"], "MYO'da yabancı dil ağırlığı yok (md. 14/2)")
for b in ("sozluBaraj", "nihaiBaraj", "oncelikliAlanSozluBaraj"):
    ok(0 < oe[b] <= 100, b)
ok(oe["md7"]["yasSiniri"] is None, "35 yaş sınırı 2019'da kaldırıldı")
ok(oe["konsolide"] is False and "doğrulanamadı" in oe["eksikDegisiklik"], "konsolide olmayan metin notu")

# 7. Türkçe karakter: bozuk kodlama izi yok, beklenen harfler var
metin = json.dumps(V, ensure_ascii=False)
ok(not re.search(r"[ÃÄÅ][\x80-\xbf]|\ufffd|Ý|Þ|ð|ý|þ", metin), "bozuk kodlama izi")
for h in "ğüşıöçİÖ":
    ok(h in metin, f"Türkçe harf yok: {h}")

print(f"{sayac} denetim, {len(hatalar)} hata")
for h in hatalar:
    print("  HATA:", h)
if hatalar:
    print("DOĞRULAMA BAŞARISIZ")
    sys.exit(1)
print("DOĞRULAMA BAŞARILI")
