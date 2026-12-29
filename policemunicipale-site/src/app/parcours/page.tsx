import type { Metadata } from "next";
import { ParcoursBrevetChronologie } from "@/components/ParcoursBrevetChronologie";
import { ParcoursTimeline } from "@/components/ParcoursTimeline";
import { getParcoursContent } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Parcours",
  description:
    "Chronologie du statut de la police municipale genevoise, du brevet fédéral et des démarches du SPMG, au 20 décembre 2026.",
};

export default function ParcoursPage() {
  const page = getParcoursContent();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">{page.title}</h1>
          <p className="lede">{page.lead}</p>
        </section>
      </div>
      <section className="section">
        <ParcoursTimeline events={page.events} kinds={page.kinds} />
        <aside className="notice parcours-note">
          <p>{page.note}</p>
        </aside>
      </section>
      <section className="section parcours-chain-section">
        <div className="section__head">
          <h2>{page.brevetTitle}</h2>
          <p>{page.brevetLead}</p>
        </div>
        <ParcoursBrevetChronologie steps={page.brevetSteps} />
      </section>
    </>
  );
}
