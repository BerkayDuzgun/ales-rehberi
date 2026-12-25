"""ALES resmî belgelerini okuyup public/data/ales.json üretir.

Girdi (data/raw/, koordinatör indirdi; adresler KAYNAKLAR.txt):
  ales2026_{1,2,3}_basvuru_kilavuzu.pdf   ÖSYM 2026-ALES başvuru kılavuzları (pdftotext -layout ile metne çevrilir)
  ogretim_elemani_yonetmelik_2018.htm      Resmî Gazete 9.11.2018/30590 asıl metin
  ogretim_elemani_degisiklik_2019.htm      Resmî Gazete 3.10.2019/30907 değişiklik (md. 7)
  ogretim_elemani_degisiklik_2026.htm      Resmî Gazete 6.3.2026/33188 değişiklik (md. 15/3)
  lisansustu_yonetmelik_konsolide.pdf      Lisansüstü Eğitim ve Öğretim Yönetmeliği, mevzuat.gov.tr konsolide metin (md. 5, 16, 25)

Her değer belgedeki cümleden düzenli ifadeyle okunur; cümle bulunamazsa betik durur (değer uydurulmaz).
Çalıştırma: py -3 -I scripts/parse_and_build.py
"""
from __future__ import annotations

import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

KOK = Path(__file__).resolve().parent.parent
HAM = KOK / "data" / "raw"
CIKTI = KOK / "public" / "data" / "ales.json"
AYLAR = {"Ocak": 1, "Şubat": 2, "Mart": 3, "Nisan": 4, "Mayıs": 5, "Haziran": 6, "Temmuz": 7, "Ağustos": 8,
         "Eylül": 9, "Ekim": 10, "Kasım": 11, "Aralık": 12}


def dur(mesaj: str) -> None:
    sys.exit(f"HATA: {mesaj}")


def sha(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def tek(desen: str, metin: str, ad: str, bayrak: int = 0) -> re.Match[str]:
    """Desen metinde tam bir kez geçmeli; yoksa ya da birden çoksa dur."""
    m = list(re.finditer(desen, metin, bayrak))
    if len(m) != 1:
        dur(f"{ad}: desen {len(m)} kez bulundu (1 bekleniyordu): {desen}")
    return m[0]


def sade(s: str) -> str:
    """Satır sonları ve çoklu boşluklar tek boşluk; tire/kesme işaretleri tek biçim."""
    s = s.replace("\u2019", "'").replace("\u2013", "-").replace("\u2014", "-")
    return re.sub(r"\s+", " ", s).strip()


def pdf_metin(p: Path) -> str:
    exe = shutil.which("pdftotext")
    if not exe:
        dur("pdftotext bulunamadı (Poppler). Git for Windows ile gelir: /mingw64/bin/pdftotext")
    r = subprocess.run([exe, "-layout", "-enc", "UTF-8", str(p), "-"], capture_output=True)
    if r.returncode != 0:
        dur(f"{p.name}: pdftotext {r.returncode}")
    return r.stdout.decode("utf-8")


def htm_metin(p: Path) -> str:
    b = p.read_bytes()
    enc = re.search(rb"charset=([\w-]+)", b)
    s = b.decode(enc.group(1).decode() if enc else "utf-8")
    s = re.sub(r"(?is)<(script|style)\b.*?</\1>|<!--.*?-->", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    return sade(html.unescape(s).replace("\xa0", " "))


def tarih(gun: str, ay: str, yil: str) -> str:
    if ay not in AYLAR:
        dur(f"bilinmeyen ay: {ay}")
    return f"{int(yil):04d}-{AYLAR[ay]:02d}-{int(gun):02d}"


def aralik(s: str, ad: str) -> dict[str, str]:
    """'25 Mart – 2 Nisan 2026' ya da '10 - 18 Haziran 2026'"""
    s = sade(s)
    m = re.fullmatch(r"(\d{1,2})(?: (\w+))? - (\d{1,2}) (\w+) (\d{4})", s)
    if not m:
        dur(f"{ad}: tarih aralığı okunamadı: {s}")
    g1, a1, g2, a2, y = m.groups()
    return {"baslangic": tarih(g1, a1 or a2, y), "bitis": tarih(g2, a2, y)}


def kilavuz(no: int) -> dict:
    p = HAM / f"ales2026_{no}_basvuru_kilavuzu.pdf"
    ham = pdf_metin(p)
    t = sade(ham)
    tek(r"2026-ALES BAŞVURU KILAVUZU", ham[:400], "kapak")
    oturumlar = {}
    for o in (1, 2, 3):
        st = tek(rf"ALES/{o} SINAV TARİHİ : (\d{{1,2}}) (\w+) (\d{{4}})", t, f"ALES/{o} sınav tarihi")
        bs = tek(rf"ALES/{o} BAŞVURU TARİHLERİ : ([\d\w\s\-]+?\d{{4}}) \(Ücret ödeme için son gün, (\d{{1,2}}) (\w+) (\d{{4}})\)", t, f"ALES/{o} başvuru")
        gb = tek(rf"ALES/{o} GEÇ BAŞVURU GÜNÜ : (\d{{1,2}}) (\w+) (\d{{4}})", t, f"ALES/{o} geç başvuru")
        oturumlar[f"ALES/{o}"] = {
            "sinavTarihi": tarih(*st.groups()),
            "basvuru": aralik(bs.group(1), f"ALES/{o}"),
            "ucretSonGun": tarih(*bs.groups()[1:]),
            "gecBasvuruGunu": tarih(*gb.groups()),
        }
    saat = tek(r"SINAV SAATİ VE SÜRESİ : (\d{2})\.(\d{2}), (\d+) dakika", t, "saat")
    ucret = tek(r"SINAV ÜCRETİ : ([\d.]+) TL", t, "ücret")
    gec = tek(r"GEÇ BAŞVURU GÜNÜ SINAV ÜCRETİ : Geç Başvuru Gününde yapılan başvurularda sınav ücreti, aynı gün %(\d+) artırımlı", t, "geç ücret")
    test = tek(r"Sayısal Testi, adayların sayısal ve mantıksal akıl yürütme \(muhakeme\) becerilerini ölçmeye yönelik (\d+) sorudan; Sözel Testi, sözel akıl yürütme \(muhakeme\) becerilerini ölçmeye yönelik (\d+) sorudan", t, "test")
    gecerlilik = tek(r"1\.5\. Bu sınavın sonuçları, açıklandığı tarihten itibaren (\d+) yıl süreyle geçerlidir\.", t, "1.5")
    tek(r"öğretim görevlisi ve araştırma görevlisi kadrolarına atanabilmek için, alanındaki puan türünde yüz üzerinden yetmiş puan alan adaylar başarılı sayılırlar", t, "1.6")
    tek(r"doğru cevap sayısından yanlış cevap sayısının dörtte biri çıkarılarak ham puanlar elde edilecektir", t, "ham puan")
    sp = tek(r"ortalaması (\d+), standart sapması (\d+) olan standart puanlara dönüştürülecektir", t, "standart puan")
    agirlik = {}
    for ad, kod in (("Sayısal", "SAY"), ("Sözel", "SOZ"), ("Eşit Ağırlık", "EA")):
        m = tek(rf"ALES {ad} Puanı (\d,\d\d) (\d,\d\d)", t, f"ağırlık {ad}")
        agirlik[kod] = {"sayisal": float(m.group(1).replace(",", ".")), "sozel": float(m.group(2).replace(",", "."))}
    # Formül: pdftotext kesir çizgisini satırlara böler; pay ve payda ayrı ayrı aranır
    tek(r"30 \[ 2 \(AP - X \) - S\] ALES Puanı = 70\+ 2\(B-X\)-S", t, "dönüşüm formülü")
    for harf, tanim in (("AP", "Adayın ağırlıklı puanı"), ("X", "Ağırlıklı puanların ortalaması"), ("S", "Ağırlıklı puanların standart sapması"), ("B", "Ağırlıklı puanların en büyüğü")):
        tek(rf"{harf} : {tanim}", t, f"formül değişkeni {harf}")
    lu = {
        "lisansustu": tek(r"başvurduğu lisansüstü programın puan türünde en az (\d+) puan", t, "1.7 YL/doktora").group(1),
        "lisansla_doktora": tek(r"lisans diplomasıyla doktora programına başvuracaklar için ise en az (\d+) puan", t, "1.7 lisansla doktora").group(1),
        "ales_agirlik_en_az": tek(r"ALES puanının, %(\d+)'den az olmamak koşuluyla", t, "1.7 ağırlık").group(1),
        "uzmanlik_mezunu": tek(r"senato tarafından (\d+)'ten düşük (\d+)'ten fazla olmamak üzere", t, "1.7 uzmanlık mezunu").groups(),
        "sanatta_yeterlik": tek(r"yüksek lisans derecesiyle başvuran adayların ALES sözel puan türünde en az (\d+) puandan, lisans derecesiyle başvuran adayların ise ALES sözel puan türünde en az (\d+) puandan", t, "1.7 sanatta yeterlik").groups(),
        "temel_tip": tek(r"(\d+) puandan az olmamak koşuluyla ilgili senatoca belirlenecek Tıpta Uzmanlık Eğitimi Giriş Sınavından alınmış Temel Tıp Puanına veya ALES'in Sayısal kısmından (\d+) puandan", t, "1.7 temel tıp").groups(),
    }
    return {
        "dosya": p.name, "sha256": sha(p), "oturumlar": oturumlar,
        "sinav": {"baslangicSaati": f"{saat.group(1)}:{saat.group(2)}", "sureDakika": int(saat.group(3)),
                  "ucretTL": int(ucret.group(1).replace(".", "")), "gecBasvuruArtisYuzde": int(gec.group(1)),
                  "testler": {"sayisal": int(test.group(1)), "sozel": int(test.group(2))}},
        "gecerlilikYil": int(gecerlilik.group(1)),
        "standartPuan": {"ortalama": int(sp.group(1)), "standartSapma": int(sp.group(2))},
        "agirliklar": agirlik, "lu": lu,
    }


def yuzde(t: str, desen: str, ad: str) -> list[int]:
    return [int(x) for x in tek(desen, t, ad).groups()]


def yonetmelik() -> dict:
    asil = HAM / "ogretim_elemani_yonetmelik_2018.htm"
    d19 = HAM / "ogretim_elemani_degisiklik_2019.htm"
    d26 = HAM / "ogretim_elemani_degisiklik_2026.htm"
    t, t19, t26 = htm_metin(asil), htm_metin(d19), htm_metin(d26)
    tek(r"Sayı : 30590", t, "asıl RG sayısı"); tek(r"Sayı : 30907", t19, "2019 RG sayısı"); tek(r"Sayı : 33188", t26, "2026 RG sayısı")
    m5 = tek(r"Alanlarındaki puan türünde 100 üzerinden (\d+) puan alanlar sınavda başarılı sayılırlar\. Bu sınavın sonuçları, açıklandığı tarihten itibaren (\w+) yıl için geçerlidir", t, "md5")
    if m5.group(2) != "beş":
        dur("md5 geçerlilik süresi beklenmedik: " + m5.group(2))
    m6 = yuzde(t, r"ALES'ten en az (\d+), Yükseköğretim Kurulu tarafından kabul edilen merkezi yabancı dil sınavından en az (\d+) puan", "md6/1-b")
    muaf70 = tek(r"Merkezi sınav muafiyetinden yararlanmayı talep edenlerin ön değerlendirme ve nihai değerlendirme aşamalarında ALES puanı (\d+) olarak kabul edilir", t, "md6/1-b muafiyet").group(1)
    dil80 = tek(r"en az bir dilde Yükseköğretim Kurulu tarafından kabul edilen merkezi yabancı dil sınavından en az (\d+) puan", t, "md6/4").group(1)
    # md. 10 ön değerlendirme
    on = yuzde(t, r"kadrolarında ALES puanının %(\d+)'ını ve yabancı dil puanının %(\d+)'ını; bu Yönetmelik kapsamındaki diğer kadrolarda ALES puanının %(\d+)'ını ve yabancı dil puanının %(\d+)'ını; meslek yüksekokullarına müracaatlarda ise ALES puanının %(\d+)'ini ve lisans mezuniyet notunun %(\d+)'unu", "md10")
    on_kat = tek(r"başvuran adaylar arasından ilan edilen kadro sayısının (\w+) katına kadar adayı", t, "md10 kat").group(1)
    # md. 11 sözlü baraj, md. 12 nihai
    sozlu = tek(r"Sözlü sınav sonucu (\d+) puanın altında olanlar başarısız sayılır ve nihai değerlendirme aşamasına geçemezler", t, "md11/3").group(1)
    ni = yuzde(t, r"ALES puanının %(\d+)'unu, lisans mezuniyet notunun %(\d+)'unu, yabancı dil puanının %(\d+)'unu ve giriş sınavı notunun %(\d+)'unu; bu Yönetmelik kapsamındaki diğer kadrolarda ALES puanının %(\d+)'unu, lisans mezuniyet notunun %(\d+)'unu, yabancı dil puanının %(\d+)'unu ve giriş sınavı notunun %(\d+)'unu; meslek yüksekokullarında ise ALES notunun %(\d+)'ini, lisans mezuniyet notunun %(\d+)'unu ve giriş sınavı notunun %(\d+)'ini", "md12")
    baraj = tek(r"Değerlendirme puanı (\d+) puanın altında olanlar sınavlarda başarısız sayılır", t, "md12 baraj").group(1)
    o15 = tek(r"Sözlü sınav sonucu (\d+) puanın altında puan alanlar, nihai değerlendirme aşamasına geçemezler", t, "md15/1").group(1)
    # 2019: md. 7/1 birinci cümle (35 yaş) kaldırıldı
    tek(r"7 nci maddesinin birinci fıkrasının birinci cümlesi yürürlükten kaldırılmış", t19, "2019 md7/1")
    tek(r"ilana ilk başvuru tarihi itibarıyla otuz beş yaşını doldurmamış olmak gerekir", t, "asıl md7/1 (kaldırılan cümle)")
    tek(r"en az tezli yüksek lisans derecesine sahip olmak veya lisans ve yüksek lisans derecesini birlikte veren programlardan mezun olmak şartı aranır", t19, "2019 md7/3")
    # 2026: md. 15/3 öncelikli alan doktora
    d_on = yuzde(t26, r"kontenjan sayısının en fazla (\d+) katı kadar aday ALES puanının %(\d+)'ı, yabancı dil puanının %(\d+)'u ve lisans mezuniyet notunun %(\d+)'u", "2026 15/3-a")
    d_yaz = tek(r"Yazılı sınav sonucu (\d+) puanın altında olanlar başarısız sayılır", t26, "2026 15/3-a baraj").group(1)
    d_ni = yuzde(t26, r"ALES puanının %(\d+)'i, lisans mezuniyet notunun %(\d+)'i, yabancı dil puanının %(\d+)'si ve yazılı sınav notunun %(\d+)'u", "2026 15/3-b")
    d_baraj = tek(r"Nihai değerlendirme puanı (\d+) puanın altında olanlar başarısız sayılır", t26, "2026 15/3-b baraj").group(1)
    # Asıl metinde md. 15 tek fıkralı; 2026 değişikliği (3) ekliyor → arada (2)'yi ekleyen ve elimizde olmayan bir değişiklik var
    if re.search(r"MADDE 15 - \(1\).*?\(2\)", t.replace("\u2013", "-")[t.find("MADDE 15"):t.find("MADDE 16")]):
        dur("md15'te (2) bulundu; eksik değişiklik notunu gözden geçir")
    if on_kat != "on":
        dur("md10 kat: " + on_kat)
    return {
        "belgeler": [
            {"ad": "Öğretim Üyesi Dışındaki Öğretim Elemanı Kadrolarına Yapılacak Atamalarda Uygulanacak Merkezi Sınav ile Giriş Sınavlarına İlişkin Usul ve Esaslar Hakkında Yönetmelik",
             "resmiGazete": {"tarih": "2018-11-09", "sayi": 30590}, "dosya": asil.name, "sha256": sha(asil)},
            {"ad": "Değişiklik (md. 7)", "resmiGazete": {"tarih": "2019-10-03", "sayi": 30907}, "dosya": d19.name, "sha256": sha(d19)},
            {"ad": "Değişiklik (md. 15/3)", "resmiGazete": {"tarih": "2026-03-06", "sayi": 33188}, "dosya": d26.name, "sha256": sha(d26)},
        ],
        "konsolide": False,
        "eksikDegisiklik": "Asıl metinde md. 15 yalnızca (1) fıkrasından oluşuyor; 2026 değişikliği (3) fıkrasını ekliyor. Arada (2) fıkrasını ekleyen bir değişiklik olmalı; bu metin elde değil, başka değişiklik olup olmadığı doğrulanamadı.",
        "md5": {"basariPuani": int(m5.group(1)), "gecerlilikYil": 5},
        "md6": {"alesEnAz": m6[0], "yabanciDilEnAz": m6[1], "yabanciDilDilKadrolari": int(dil80), "muafiyetteAlesKabul": int(muaf70)},
        "md7": {"yasSiniri": None, "yasSiniriNotu": "Araştırma görevlisi için 35 yaş sınırı (md. 7/1 birinci cümle) 3.10.2019 değişikliğiyle yürürlükten kaldırıldı."},
        "degerlendirme": {
            "dil": {"ad": "Yabancı dil kadroları (md. 6/4 kapsamı, MYO'dakiler dahil)",
                    "on": {"ales": on[0], "dil": on[1]}, "nihai": {"ales": ni[0], "lisans": ni[1], "dil": ni[2], "giris": ni[3]}},
            "diger": {"ad": "Diğer araştırma görevlisi ve öğretim görevlisi kadroları",
                      "on": {"ales": on[2], "dil": on[3]}, "nihai": {"ales": ni[4], "lisans": ni[5], "dil": ni[6], "giris": ni[7]}},
            "myo": {"ad": "Meslek yüksekokulları",
                    "on": {"ales": on[4], "lisans": on[5]}, "nihai": {"ales": ni[8], "lisans": ni[9], "giris": ni[10]}},
            "oncelikliDoktora": {"ad": "Öncelikli alan doktora öğrencisi seçimi (md. 15/3, 2026)",
                                 "on": {"ales": d_on[1], "dil": d_on[2], "lisans": d_on[3]}, "onKat": d_on[0],
                                 "nihai": {"ales": d_ni[0], "lisans": d_ni[1], "dil": d_ni[2], "yazili": d_ni[3]},
                                 "yaziliBaraj": int(d_yaz), "nihaiBaraj": int(d_baraj)},
        },
        "onDegerlendirmeKat": 10,
        "sozluBaraj": int(sozlu),
        "nihaiBaraj": int(baraj),
        "oncelikliAlanSozluBaraj": int(o15),
    }


LU_YONETMELIK = "lisansustu_yonetmelik_konsolide.pdf"


def lu_maddeler(t: str) -> dict[int, str]:
    """Konsolide metni maddelere böler: {madde no: madde metni} (sade biçimde)."""
    t = sade(t)
    parca = re.split(r"(?=MADDE (\d+) - )", t)
    m: dict[int, str] = {}
    for x in parca:
        g = re.match(r"MADDE (\d+) - ", x)
        if g and int(g.group(1)) not in m:
            m[int(g.group(1))] = x
    for n in (5, 15, 16, 25):
        if n not in m:
            dur(f"lisansüstü yönetmelik: madde {n} bulunamadı")
    return m


def lisansustu_yonetmelik() -> dict:
    """Lisansüstü Eğitim ve Öğretim Yönetmeliği (konsolide, mevzuat.gov.tr 7.5.21510) md. 5, 16, 25 eşikleri.
    Her eşik ilgili maddenin cümlesinden okunur; validate_data.py aynı değerleri başka bir PDF okuyucusuyla yeniden okur."""
    p = HAM / LU_YONETMELIK
    if not p.exists():
        dur(f"{p.name} yok (KAYNAKLAR.txt)")
    m = lu_maddeler(pdf_metin(p))
    m5, m16, m25 = m[5], m[16], m[25]
    sayi = lambda d, x, ad: int(tek(d, x, ad).group(1))
    v = {
        "dosya": p.name, "sha256": sha(p),
        "yuksekLisansAlesEnAz": sayi(r"lisans diplomasına ve başvurduğu programın puan türünde (\d+) puandan az olmamak üzere senato", m5, "md. 5/1"),
        "uzmanlikMezunuSenatoAraligi": [int(x) for x in tek(r"(\d+)'ten düşük (\d+)'ten fazla olmamak üzere", m5, "md. 5/5-a").groups()],
        "agirlikEnAzYuzde": {
            "yuksekLisans": sayi(r"ALES puanının ?%(\d+)'den az olmamak koşuluyla", m5, "md. 5/3"),
            "doktora": sayi(r"\(3\) ALES puanının ?% ?(\d+)'den az olmamak koşuluyla", m16, "md. 16/3"),
            "sanattaYeterlik": sayi(r"\(4\) ALES puanının ?%(\d+)'den az olmamak koşuluyla", m25, "md. 25/4"),
        },
        "doktoraYuksekLisanslaAlesEnAz": sayi(r"Tezli yüksek lisans diplomasına sahip olmaları ve ALES'ten başvurduğu programın puan türünde (\d+) puandan", m16, "md. 16/1-a"),
        "doktoraLisanslaGnoEnAz4luk": sayi(r"Lisans derecesiyle doktora programına başvuranların lisans mezuniyet not ortalamalarının 4 üzerinden en az (\d+) veya muadili", m16, "md. 16/1-c GNO"),
        "doktoraLisanslaAlesEnAz": sayi(r"en az \d+ veya muadili bir puan olması ve ALES'ten başvurduğu programın puan türünde (\d+) puandan", m16, "md. 16/1-c ALES"),
        "doktoraYabanciDilEnAz": sayi(r"\(5\) Doktora programına öğrenci kabulünde anadilleri dışında .*? sınavlarından en az (\d+) puan", m16, "md. 16/5"),
        "temelTipDoktora": {
            "tusTemelTip": sayi(r"lisans diplomasına ve (\d+) puandan az olmamak koşuluyla ilgili senato kararı ile belirlenecek Tıpta Uzmanlık", m16, "md. 16/6 TUS"),
            "alesSayisal": sayi(r"temel tıp puanına veya ALES'in sayısal puan türünde (\d+) puandan", m16, "md. 16/6 ALES"),
        },
        "sanattaYeterlikSozel": {
            "yuksekLisansla": sayi(r"yüksek lisans derecesiyle başvuran adayların ALES sözel puan türünde en az (\d+) puandan", m25, "md. 25/1 YL"),
            "lisansla": sayi(r"lisans derecesiyle başvuran adayların ise ALES sözel puan türünde en az (\d+) puandan", m25, "md. 25/1 lisans"),
        },
        "sanattaYeterlikLisanslaGnoEnAz4luk": sayi(r"sanatta yeterlik programına başvuranların lisans mezuniyet not ortalamalarının 4 üzerinden en az (\d+) veya muadili", m25, "md. 25/2"),
        # md. 16/7 (Ek: RG 6/3/2026-33188): öncelikli alanlarda doktora öğrencisi seçimi Öğretim Elemanı Atama Yönetmeliğine göre
        "oncelikliAlanDoktora": bool(tek(r"\(7\) \(Ek:RG-6/3/2026-33188\) Yükseköğretim Kurulu tarafından belirlenen yükseköğretim kurumlarının Yükseköğretim Kurulunca tespit edilen öncelikli alanlarındaki doktora programlarına", m16, "md. 16/7")),
        "degisiklikler": {str(n): sorted(set(re.findall(r"RG-(\d{1,2}/\d{1,2}/\d{4}-\d+)", m[n]))) for n in (5, 15, 16, 25)},
    }
    return v


def takvim() -> dict:
    """ÖSYM sınav takvimi sayfası (koordinatör 24.12.2026'da tek istekle kaydetti). Her 2027-ALES oturumu sayfada iki ayrı
    tabloda geçer: (A) etiket, -, başvuru, başvuru, geç, geç, sınav, -, sonuç; (B) etiket, sınav, başvuru, başvuru, geç, geç, sonuç.
    İkisi de tam bir kez bulunmalı ve aynı olmalı."""
    p = HAM / "osym_sinav_takvimi_20261224.htm"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", s)
    hucre = [sade(html.unescape(x)) for x in re.sub(r"<[^>]+>", "\n", s).splitlines()]
    hucre = [x for x in hucre if x]
    T = r"\d\d\.\d\d\.\d{4}"
    iso = lambda x: f"{x[6:10]}-{x[3:5]}-{x[0:2]}"  # noqa: E731
    oturumlar = {}
    for no in (1, 2, 3):
        etiket = f"2027-ALES/{no}"
        a_, b_ = [], []
        for i, h in enumerate(hucre):
            if h != etiket:
                continue
            x = hucre[i + 1:i + 9]
            if len(x) == 8 and x[0] == "-" and x[6] == "-" and all(re.fullmatch(T, x[k]) for k in (1, 2, 5, 7)) and all(re.fullmatch(T + r" \d\d:\d\d", x[k]) for k in (3, 4)):
                a_.append((x[5], x[1], x[2], x[3][:10], x[7]))
            y = hucre[i + 1:i + 7]
            if len(y) == 6 and all(re.fullmatch(T, y[k]) for k in (0, 1, 2, 5)) and all(re.fullmatch(T + r" \d\d:\d\d", y[k]) for k in (3, 4)):
                b_.append((y[0], y[1], y[2], y[3][:10], y[5]))
        if len(a_) != 1 or len(b_) != 1 or a_[0] != b_[0]:
            dur(f"takvim {etiket}: tablo A {a_}, tablo B {b_}")
        sinav, b0, b1, gec, sonuc = a_[0]
        oturumlar[f"ALES/{no}"] = {"sinavTarihi": iso(sinav), "sonucTarihi": iso(sonuc), "basvuru": {"baslangic": iso(b0), "bitis": iso(b1)}, "gecBasvuruGunu": iso(gec)}
    return {"kaynak": "https://www.osym.gov.tr/TR,8797/takvim.html", "dosya": p.name, "sha256": sha(p), "okundu": "2026-12-24", "oturumlar": oturumlar}


def main() -> None:
    k = [kilavuz(i) for i in (1, 2, 3)]
    # Ortak kurallar üç kılavuzda aynı olmalı
    for alan in ("sinav", "gecerlilikYil", "standartPuan", "agirliklar", "lu"):
        if not all(x[alan] == k[0][alan] for x in k):
            dur(f"kılavuzlar arasında fark: {alan}")
    # Oturum tarihleri: her oturum için kendi kılavuzu esas; eski kılavuzla farklar kaydedilir
    oturumlar, degisiklikler = {}, []
    for i, ad in enumerate(("ALES/1", "ALES/2", "ALES/3")):
        oturumlar[ad] = {**k[i]["oturumlar"][ad], "kaynak": k[i]["dosya"], "sonucTarihi": None}
        for j in range(3):
            if k[j]["oturumlar"][ad] != k[i]["oturumlar"][ad]:
                for alan, v in k[j]["oturumlar"][ad].items():
                    if v != k[i]["oturumlar"][ad][alan]:
                        degisiklikler.append({"oturum": ad, "alan": alan, "kilavuz": k[j]["dosya"], "deger": v, "esas": k[i]["oturumlar"][ad][alan]})
    lu = k[0]["lu"]
    # Kılavuz md. 1.7 ile yönetmelik md. 5, 16, 25 birebir tutmalı; tutmazsa yayımlanmaz
    luy = lisansustu_yonetmelik()
    es = [
        ("YL ALES", int(lu["lisansustu"]), luy["yuksekLisansAlesEnAz"]),
        ("doktora (YL ile) ALES", int(lu["lisansustu"]), luy["doktoraYuksekLisanslaAlesEnAz"]),
        ("lisansla doktora ALES", int(lu["lisansla_doktora"]), luy["doktoraLisanslaAlesEnAz"]),
        ("ALES ağırlığı YL", int(lu["ales_agirlik_en_az"]), luy["agirlikEnAzYuzde"]["yuksekLisans"]),
        ("ALES ağırlığı doktora", int(lu["ales_agirlik_en_az"]), luy["agirlikEnAzYuzde"]["doktora"]),
        ("ALES ağırlığı sanatta yeterlik", int(lu["ales_agirlik_en_az"]), luy["agirlikEnAzYuzde"]["sanattaYeterlik"]),
        ("uzmanlık mezunu aralığı", [int(x) for x in lu["uzmanlik_mezunu"]], luy["uzmanlikMezunuSenatoAraligi"]),
        ("sanatta yeterlik sözel", [int(x) for x in lu["sanatta_yeterlik"]], [luy["sanattaYeterlikSozel"]["yuksekLisansla"], luy["sanattaYeterlikSozel"]["lisansla"]]),
        ("temel tıp", [int(x) for x in lu["temel_tip"]], [luy["temelTipDoktora"]["tusTemelTip"], luy["temelTipDoktora"]["alesSayisal"]]),
    ]
    for ad, kil, yon in es:
        if kil != yon:
            dur(f"kılavuz md. 1.7 ile lisansüstü yönetmeliği farklı: {ad}: kılavuz {kil}, yönetmelik {yon}")
    veri = {
        "surum": 1,
        "kaynaklar": [{"ad": f"2026-ALES/{i + 1} Başvuru Kılavuzu", "dosya": x["dosya"], "sha256": x["sha256"]} for i, x in enumerate(k)],
        "sinav": {**k[0]["sinav"], "gecerlilikYil": k[0]["gecerlilikYil"], "basariPuaniKadro": 70},
        "puanlama": {
            "hamPuan": "Doğru sayısı − yanlış sayısı ÷ 4 (her test ayrı)",
            "standartPuan": k[0]["standartPuan"],
            "agirliklar": k[0]["agirliklar"],
            "donusum": "ALES = 70 + 30·[2(AP − X) − S] / [2(B − X) − S]",
            "degiskenler": {"AP": "Adayın ağırlıklı puanı", "X": "Ağırlıklı puanların ortalaması", "S": "Ağırlıklı puanların standart sapması", "B": "Ağırlıklı puanların en büyüğü"},
            "yayimlanmayan": "Oturumların ham puan ortalaması, standart sapması ve ağırlıklı puanların en büyüğü yayımlanmıyor; bu yüzden netten ALES puanı hesaplanamaz.",
        },
        "oturumlar2026": oturumlar,
        "kilavuzFarklari": degisiklikler,
        "lisansustuKilavuz": {
            "kaynak": "2026-ALES Başvuru Kılavuzu md. 1.7",
            "yonetmelikKarsilastirmasi": "tutarli",
            "yuksekLisansVeDoktora": int(lu["lisansustu"]),
            "lisanslaDoktora": int(lu["lisansla_doktora"]),
            "alesAgirligiEnAzYuzde": int(lu["ales_agirlik_en_az"]),
            "uzmanlikMezunuSenatoAraligi": [int(lu["uzmanlik_mezunu"][0]), int(lu["uzmanlik_mezunu"][1])],
            "sanattaYeterlikSozel": {"yuksekLisansla": int(lu["sanatta_yeterlik"][0]), "lisansla": int(lu["sanatta_yeterlik"][1])},
            "temelTipDoktora": {"tusTemelTip": int(lu["temel_tip"][0]), "alesSayisal": int(lu["temel_tip"][1])},
        },
        "lisansustuYonetmelik": luy,
        "ogretimElemani": yonetmelik(),
        "takvim2027": takvim(),
    }
    CIKTI.parent.mkdir(parents=True, exist_ok=True)
    CIKTI.write_text(json.dumps(veri, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"yazıldı {CIKTI.relative_to(KOK)}; kılavuz farkı {len(degisiklikler)}")


if __name__ == "__main__":
    main()
