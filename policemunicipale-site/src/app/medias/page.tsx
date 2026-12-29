import type { Metadata } from "next";
import Image from "next/image";
import { getMediasContent } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Médias",
};

export default function MediasPage() {
  const page = getMediasContent();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">{page.title}</h1>
          <p className="lede">{page.lead}</p>
        </section>
      </div>
      <section className="section">
        <div className="media-grid">
          {page.images.map((item) => (
            <figure key={item.src}>
              <Image
                src={item.src}
                alt={item.alt}
                width={480}
                height={320}
              />
            </figure>
          ))}
        </div>
        <p className="media-caption" style={{ marginTop: "1.25rem" }}>
          {page.caption}
        </p>
      </section>
    </>
  );
}
