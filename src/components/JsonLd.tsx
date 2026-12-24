/** Yapılandırılmış veri: "<" kaçırılır, metin içinde </script> kapanmasın */
export function JsonLd({ veri }: { veri: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }} />;
}
