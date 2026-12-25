# Veri kaynakları

Bütün veriler resmî belgelerden okunur; başka sitelerin derlemesi kullanılmaz. YÖK Atlas'a istek atılmaz.
Belgeleri koordinatör oturumu 24.12.2026'da indirdi (adresler `data/raw/KAYNAKLAR.txt`). Bu repodaki betikler internete istek atmaz.

## Belgeler (`data/raw/`)
| Belge | Dosya | Adres | SHA-256 |
|---|---|---|---|
| ÖSYM 2026-ALES/1 Başvuru Kılavuzu | `ales2026_1_basvuru_kilavuzu.pdf` | https://dokuman.osym.gov.tr/pdfdokuman/2026/ALES-1/kilavuz_b25032026.pdf | `8b2f2d35ee2af31f407f0df742821aa960abd9ecde77865d5d613574956b51cb` |
| ÖSYM 2026-ALES/2 Başvuru Kılavuzu | `ales2026_2_basvuru_kilavuzu.pdf` | https://dokuman.osym.gov.tr/web/2026/7/basvuru-kilavuzu-s8si6u-30101118.pdf | `f85efcd5c5458ff6be185df6d34a0df7d248d1c168f1fd7dd66327ae251b7a7d` |
| ÖSYM 2026-ALES/3 Başvuru Kılavuzu | `ales2026_3_basvuru_kilavuzu.pdf` | https://dokuman.osym.gov.tr/web/2026/10/basvuru-kilavuzu-pijez5-06105839.pdf | `d23dee610ca07ed93e0c584bb33bf20aee1f802d7ed8e876ace1f7e0872c3bc1` |
| Öğretim Üyesi Dışındaki Öğretim Elemanı Kadrolarına … Yönetmelik (RG 9.11.2018, 30590), asıl metin | `ogretim_elemani_yonetmelik_2018.htm` | https://resmigazete.gov.tr/eskiler/2018/11/20181109-3.htm | `a64fbb16714f495e764912d68eda811a84dc111e8b14312533d11b3101c2e434` |
| Aynı yönetmelikte değişiklik (RG 3.10.2019, 30907): md. 7/1 birinci cümle kaldırıldı, 7/3–4 değişti, geçici md. 2 | `ogretim_elemani_degisiklik_2019.htm` | https://resmigazete.gov.tr/eskiler/2019/10/20191003-2.htm | `9e54415b1519440eab5cd52ff443c5f9e628f7a45a283ce6c200aba49eb047a5` |
| Aynı yönetmelikte değişiklik (RG 6.3.2026, 33188): md. 15/3 öncelikli alan doktora | `ogretim_elemani_degisiklik_2026.htm` | https://resmigazete.gov.tr/eskiler/2026/03/20260306-4.htm | `d5fe1aa65665027e5ed5059bef56de82b2155e88ad7020755d98f6aefe10cfdf` |

Okunma tarihi: 24.12.2026. Özetler `scripts/validate_data.py` her çalıştığında dosyalarla karşılaştırılır.

### Lisansüstü Eğitim ve Öğretim Yönetmeliği (25.12.2026'da eklendi)
- `lisansustu_yonetmelik_konsolide.pdf` (https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.21510.pdf), 14 sayfa,
  SHA-256 `d9c8873b…29cc`. Kullanıcı tarayıcısıyla indirdi; son değişiklik RG 6.3.2026/33188.
- `parse_and_build.py` md. 5, 16 ve 25'i madde madde ayırıp eşikleri okur (`lisansustuYonetmelik`) ve kılavuz md. 1.7
  değerleriyle karşılaştırır; tek fark derlemeyi durdurur. Sonuç: dokuz eşiğin hepsi aynı (`yonetmelikKarsilastirmasi: "tutarli"`).
- `validate_data.py` aynı eşikleri pymupdf ile ikinci kez okur (derleme pdftotext kullanır).
- Kılavuzda olmayan, yönetmelikten eklenenler: lisansla doktorada lisans not ortalaması 4 üzerinden en az 3 (md. 16/1-c),
  doktora ve sanatta yeterlikte yabancı dil en az 55 (md. 16/5, 25/3), öncelikli alan doktora bağlantısı (md. 16/7).

### Eksik belge
- Öğretim elemanı yönetmeliğinin **konsolide metni bulunamadı**. Asıl metin + 2019 + 2026 değişiklikleri okundu.
  Asıl metinde md. 15 tek fıkralı, 2026 değişikliği (3) fıkrasını ekliyor: arada (2)'yi ekleyen bir değişiklik olmalı, elde değil.
  Başka değişiklik olup olmadığı **doğrulanamadı** (`ogretimElemani.eksikDegisiklik`).

### 2027 sınav takvimi
`osym_sinav_takvimi_20261224.htm`: https://www.osym.gov.tr/TR,8797/takvim.html sayfası, koordinatör 24.12.2026'da tek istekle kaydetti
(adı koordinatör kopyasında `.html`; git satır sonu kuralı `*.htm` için kapalı olduğundan `.htm` uzantısıyla saklanır, içerik aynı; SHA-256 `451323b7817a376acd8478464bca4a927543cce9ab1db1a188d937282e8e78db`). Her 2027-ALES oturumu sayfada iki ayrı tabloda geçer;
ayrıştırıcı ikisini de okur ve birebir aynı olmasını şart koşar.

## Bilerek bulunmayanlar
- **Oturum istatistikleri** (ham puan ortalaması, standart sapma, ağırlıklı puanların en büyüğü, dağılım): ÖSYM 2017'den beri yayımlamıyor.
  Bu yüzden netten ALES puanı ve yüzdelik **hesaplanmaz**; yalnızca formül ve ağırlıklar açıklanır.
- **2026 oturumlarının sonuç tarihleri**: kılavuzda yok → `null`.
- Üniversite/program bazında ALES tabanları ve senatoların koyduğu üst eşikler: resmî toplu kaynak yok.

## Kılavuzlar arası fark
2026-ALES/1 kılavuzunda ALES/2 sınav tarihi 26 Temmuz 2026, ALES/2 ve ALES/3 kılavuzlarında 2 Ağustos 2026.
Her oturum için kendi kılavuzu esas alınır; fark `kilavuzFarklari` alanında kayıtlıdır.

## Hat
1. `py -3 -I scripts/parse_and_build.py`: kılavuzlar `pdftotext -layout` (Poppler) ile, yönetmelikler HTML'den metne çevrilir;
   her değer belgedeki cümleden düzenli ifadeyle okunur, desen tam bir kez bulunmazsa betik durur → `public/data/ales.json`.
2. `py -3 -I scripts/validate_data.py` (`npm run validate-data`): özetler, ağırlık toplamları (her aşama 100), tarih sırası,
   aralıklar, kılavuz–yönetmelik tutarlılığı, Türkçe karakter.
3. `node scripts/karsilastir.mjs`: kodu görmeyen ikinci okuyucunun PDF sayfalarını görsel okuyarak hazırladığı
   `data/ikinci_okuma.json` ile alan alan karşılaştırma; fark 0 olmalı.
