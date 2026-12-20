import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Communications",
};

export default function CommunicationsPage() {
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
        <div className="article-list">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
