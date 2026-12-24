/** Rehber yazıları: her biri src/app/rehber/<slug>/page.tsx. Tarih = yazının dayandığı belgelerin son okunduğu gün. */
export interface Yazi { slug: string; baslik: string; ozet: string; tarih: string }
export const YAZILAR: Yazi[] = [
  { slug: "ales-puani-nasil-hesaplanir", baslik: "ALES puanı nasıl hesaplanır?", ozet: "Ham puan, standart puan, ağırlıklı puan ve 100'lük dönüşüm adım adım; netten neden kesin puan çıkmaz.", tarih: "2026-12-24" },
  { slug: "lisansustu-ales-sarti", baslik: "Yüksek lisans ve doktora için ALES şartı", ozet: "Kılavuza göre asgari puanlar, ALES aranmayan programlar, sanatta yeterlik ve temel tıp bilimleri.", tarih: "2026-12-24" },
  { slug: "arastirma-gorevlisi-alimi", baslik: "Araştırma görevlisi ve öğretim görevlisi alımı nasıl işler?", ozet: "Genel şartlar, ilan, ön değerlendirme, giriş sınavı ve nihai değerlendirme; yönetmelikteki oranlar ve barajlar.", tarih: "2026-12-24" },
  { slug: "ales-puan-turleri", baslik: "ALES puan türleri: sayısal, sözel ve eşit ağırlık", ozet: "Puan türü seçilmez, herkese üç puan hesaplanır; testlerin ağırlıkları, hangi türün sana lazım olduğu ve özel durumlar.", tarih: "2026-12-25" },
  { slug: "ales-basvurusu-ve-sinav-gunu", baslik: "ALES başvurusu ve sınav günü", ozet: "Başvuru yolları, ücret ve geç başvuru, sınava girerken yanında olması gerekenler ve salon kuralları.", tarih: "2026-12-24" },
];
