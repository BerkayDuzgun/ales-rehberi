# Lisansüstü Yolu (ALES rehberi)

lisansustuyolu.com: ALES'e girecek ve lisansüstü başvurusu yapacak adaylar için bağımsız, mobil öncelikli, statik rehber.
ÖSYM, YÖK veya herhangi bir üniversiteyle bağı yoktur.

## Durum
- **Faz 0 (bitti):** iskelet, kimlik, yasal sayfalar, manifest ve simgeler, reklam yerleri.
- **Faz 1 (veri):** kılavuzlar ve öğretim elemanı yönetmeliği okundu → `public/data/ales.json`; doğrulama ve bağımsız ikinci okuma 0 fark. Ayrıntı: `DATA_SOURCES.md`.
  Belge listesi: `../_ortak/YENILEME17-VERI.md`. ÖSYM sunucusundan otomatik indirme yapılmaz.
- **Faz 2–3:** puan hesaplama (resmî formül ve resmî örnekle test), oturum bilgileri, asgari ALES şartları, rehber yazıları; kalite denetimi.

## Kurallar
- Uydurma veri yok: bilinmeyen değer `null`, arayüzde "—". Başka sitelerin derlemeleri kullanılmaz.
- Kullanıcı verisi yalnızca tarayıcıda (`localStorage`, `ales:` öneki).
- Ortak dosyalar (`next.config.ts`, `postcss.config.mjs`, `public/_headers`, `scripts/postbuild.mjs`, `scripts/update-data.mjs`,
  `src/lib/urlDurum.ts`, `.gitattributes`) `../_ortak/dosyalar` altında düzenlenir ve `node _ortak/senkron.mjs` ile dağıtılır.

## Kimlik
Mürdüm `#5B2167`, hardal `#A16207`, kâğıt zemin `#FAF7F2`; Fraunces (başlık) + Public Sans (gövde), tabular-nums;
ince kenarlık, gölgesiz kâğıt kart, dergi düzeni, 2px köşe. Amblem: `src/components/BrandLogo.tsx` (lentolu kapı).

## Komutlar
```
npm ci
npm run dev
npx tsc --noEmit
NEXT_PUBLIC_SITE_URL=https://lisansustuyolu.com npm run build   # out/
```
Ortam değişkenleri: `.env.example`.
