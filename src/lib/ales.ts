// public/data/ales.json: scripts/parse_and_build.py çıktısı (kaynaklar DATA_SOURCES.md). Derleme anında içe aktarılır.
import ham from "../../public/data/ales.json";

export type PuanTuru = "SAY" | "SOZ" | "EA";
export const PUAN_TURU_AD: Record<PuanTuru, string> = { SAY: "Sayısal", SOZ: "Sözel", EA: "Eşit ağırlık" };
export interface Oturum { sinavTarihi: string; sonucTarihi: string | null; basvuru: { baslangic: string; bitis: string }; gecBasvuruGunu: string; ucretSonGun?: string }

export const ALES = ham;
export const OTURUM_2026 = ham.oturumlar2026 as Record<string, Oturum>;
export const OTURUM_2027 = ham.takvim2027.oturumlar as Record<string, Oturum>;
export const AGIRLIK = ham.puanlama.agirliklar as Record<PuanTuru, { sayisal: number; sozel: number }>;
export const OE = ham.ogretimElemani;
export const LU = ham.lisansustuKilavuz;
/** Lisansüstü Eğitim ve Öğretim Yönetmeliği (konsolide) md. 5, 16, 25: kılavuz md. 1.7 ile derlemede karşılaştırılır */
export const LUY = ham.lisansustuYonetmelik;

/** Kaynak adları (sayfalarda "Kaynak:" satırı) */
export const KAYNAK = {
  kilavuz: "ÖSYM 2026-ALES Başvuru Kılavuzu (yayım tarihi: —)",
  yonetmelik: "Öğretim Üyesi Dışındaki Öğretim Elemanı Kadrolarına Yapılacak Atamalarda Uygulanacak Merkezi Sınav ile Giriş Sınavlarına İlişkin Usul ve Esaslar Hakkında Yönetmelik",
  yonetmelikKisa: "Öğretim Elemanı Atama Yönetmeliği (RG 9.11.2018/30590; değişiklikler 3.10.2019/30907 ve 6.3.2026/33188)",
  luYonetmelik: "Lisansüstü Eğitim ve Öğretim Yönetmeliği (mevzuat.gov.tr konsolide metin, yayım tarihi: —; son değişiklik RG 6.3.2026/33188)",
  takvim: "ÖSYM Sınav Takvimi (osym.gov.tr; yayım tarihi: —; 24.12.2026'da okundu)",
} as const;
