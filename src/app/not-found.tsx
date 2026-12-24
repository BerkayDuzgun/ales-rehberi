import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Sayfa bulunamadı – Lisansüstü Yolu", description: "Aradığın sayfa bulunamadı.", robots: { index: false } };
export default function Yok() {
  return (
    <div className="yazi">
      <p className="ust"><span className="rakam">404</span> · Sayfa yok</p>
      <h1>Bu sayfa bulunamadı</h1>
      <p className="text-soluk">Adres değişmiş veya yanlış yazılmış olabilir.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/" className="btn-ana">Ana sayfaya dön</Link>
        <Link href="/sss/" className="btn-sade">Sık sorulan sorular</Link>
      </div>
    </div>
  );
}
