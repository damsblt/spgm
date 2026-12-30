import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "@/components/ExternalLink";
import {
  externalCommunicationHref,
  formatDateFr,
  getAllArticles,
  publishedSubtitle,
} from "@/lib/content";
import { discoverArticleLabel } from "@/lib/links";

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
            const showPhoto =
              (article.slug === "au-service-de-la-population-genevoise" ||
                article.slug ===
                  "pas-jouer-aux-cowboys-mais-juste-se-proteger" ||
                article.slug ===
                  "geneve-un-fourgon-fonce-sur-des-policiers-municipaux" ||
                article.slug ===
                  "engagement-au-quotidien-des-polices-municipales" ||
                article.slug ===
                  "11-04-article-du-20minutes-les-policiers-de-carouge-iront-se-coucher-plus-tot" ||
                article.slug ===
                  "deux-malfrats-tirent-sur-la-police-municipale-de-plan-les-ouates") &&
              !article.featuredImageFallback;
            return (
              <article
                key={article.slug}
                className={`comm-preview-item${
                  showPhoto ? " comm-preview-item--media" : ""
                }`}
              >
                {showPhoto ? (
                  <div className="comm-preview-item__media">
                    <Image
                      src={article.featuredImage}
                      alt={article.featuredImageAlt}
                      width={640}
                      height={360}
                    />
                  </div>
                ) : null}
                <div className="comm-preview-item__body">
                  {article.date ? (
                    <time dateTime={article.date}>{formatDateFr(article.date)}</time>
                  ) : null}
                  <h2>{article.title}</h2>
                  {subtitle ? <p>{subtitle}</p> : null}
                  {href ? (
                    <ExternalLink href={href}>
                      {discoverArticleLabel(href)}
                    </ExternalLink>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
