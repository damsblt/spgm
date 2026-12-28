import type { Metadata } from "next";
import { ExternalLink } from "@/components/ExternalLink";
import {
  externalCommunicationHref,
  formatDateFr,
  getAllArticles,
  publishedSubtitle,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Aperçu des communications",
};

export default function CommunicationsPreviewPage() {
  const articles = getAllArticles();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">Communications</h1>
          <p className="lede">
            {articles.length} articles et actualités publiés par le SPMG.
          </p>
        </section>
      </div>
      <section className="section">
        <div className="comm-preview-list">
          {articles.map((article) => {
            const href = externalCommunicationHref(article);
            const subtitle = publishedSubtitle(article.body);
            return (
              <article key={article.slug} className="comm-preview-item">
                {article.date ? (
                  <time dateTime={article.date}>{formatDateFr(article.date)}</time>
                ) : null}
                <h2>{article.title}</h2>
                {subtitle ? <p>{subtitle}</p> : null}
                {href ? (
                  <ExternalLink href={href}>Découvrir l’article</ExternalLink>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
