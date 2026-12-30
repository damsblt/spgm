import Image from "next/image";
import Link from "next/link";
import { formatDateFr, type ArticleMeta } from "@/lib/content";

export function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/communications/${article.slug}`} className="article-card">
      <div
        className={`article-card__media${
          article.featuredImageFallback ? " article-card__media--fallback" : ""
        }`}
      >
        <Image
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          width={640}
          height={360}
        />
      </div>
      <div className="article-card__body">
        {article.date ? (
          <time dateTime={article.date}>{formatDateFr(article.date)}</time>
        ) : null}
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
      </div>
    </Link>
  );
}
