import type { Metadata } from "next";
export const metadata: Metadata = { title: "Bağlantı yok – Lisansüstü Yolu", description: "İnternet bağlantısı yok.", robots: { index: false } };
export default function Cevrimdisi() {
  const b = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <div className="yazi">
      <p className="ust">Çevrimdışı</p>
      <h1>Bağlantı yok</h1>
      <p className="text-soluk">Bu sayfayı daha önce açmadığın için bağlantısız gösteremiyoruz. Bağlantın geri gelince yeniden dene.</p>
      {/* Tam sayfa geçişi: bağlantısızken önbellekteki sayfa açılır */}
      <div className="mt-6 flex flex-wrap gap-2"><a href={`${b}/`} className="btn-ana">Ana sayfa</a></div>
    </div>
  );
}
