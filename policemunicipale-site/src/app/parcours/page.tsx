import type { Metadata } from "next";
import { ParcoursBrevetChronologie } from "@/components/ParcoursBrevetChronologie";
import { ParcoursTimeline } from "@/components/ParcoursTimeline";

export const metadata: Metadata = {
  title: "Parcours",
  description:
    "Chronologie du statut de la police municipale genevoise, du brevet fédéral et des démarches du SPMG, au 20 décembre 2026.",
};

export default function ParcoursPage() {
  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">Parcours</h1>
          <p className="lede">
            Chronologie du statut de la police municipale genevoise, du brevet
            fédéral de policier et des démarches du syndicat. État des lieux au
            20 décembre 2026. Seuls des faits établis y figurent.
          </p>
        </section>
      </div>
      <section className="section">
        <ParcoursTimeline />
        <aside className="notice parcours-note">
          <p>
            En 2026, le syndicat dispose de documents de travail : un
            argumentaire sur une initiative centrée sur le brevet fédéral, et
            une relecture d’un projet d’initiative intercommunale. Ces textes
            ne sont pas des faits historiques. Ils ne figurent pas comme étapes
            de cette chronologie.
          </p>
        </aside>
      </section>
      <section className="section parcours-chain-section">
        <div className="section__head">
          <h2>Demande de brevet fédéral</h2>
          <p>
            Chronologie de la demande tendant à ce que les agents des polices
            municipales genevoises puissent obtenir le brevet fédéral de
            policier. Jusqu’au renvoi du 29 août 2024, les dates, les organes et
            les motifs suivent l’arrêt{" "}
            <span className="parcours-ref">B-2051/2022</span>, sauf pour
            l’attribution faite par la presse. La décision du SEFRI du
            15 septembre 2026 est ensuite rapportée d’après son propre texte.
          </p>
        </div>
        <ParcoursBrevetChronologie />
      </section>
    </>
  );
}
