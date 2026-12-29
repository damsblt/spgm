import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { getAccueilContent } from "@/lib/pages";

export default function HomePage() {
  const latest = getAllArticles().slice(0, 4);
  const page = getAccueilContent();

  return (
    <>
      <section className="hero" aria-label="Présentation SPMG">
        <div className="hero__media">
          <Image
            src={page.heroImage.src}
            alt={page.heroImage.alt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero__veil" />
        <div className="hero__content">
          <p className="hero__kicker">{page.kicker}</p>
          <h1>{page.title}</h1>
          <p className="hero__lead">{page.lead}</p>
          <div className="hero__actions">
            {page.actions.map((action, index) => (
              <Link
                key={action.href}
                href={action.href}
                className={index === 0 ? "btn btn--primary" : "btn btn--ghost"}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="gallery-strip" aria-label="Galerie">
        {page.gallery.map((image) => (
          <figure key={image.src}>
            <Image
              src={image.src}
              alt={image.alt}
              width={280}
              height={160}
            />
          </figure>
        ))}
      </div>

      <section className="section">
        <div className="section__head">
          <h2>{page.goalsTitle}</h2>
          <p>{page.goalsLead}</p>
        </div>
        <ul className="goals">
          {page.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>{page.historyTitle}</h2>
          <p>{page.historyLead}</p>
        </div>
        <div className="timeline">
          {page.history.map((item) => (
            <div className="timeline__item" key={`${item.year}-${item.text}`}>
              <div className="timeline__year">{item.year}</div>
              <div>{item.text}</div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: "1.25rem" }}>
          <Link href={page.historyLink.href} className="btn btn--solid">
            {page.historyLink.label}
          </Link>
        </p>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>{page.communicationsTitle}</h2>
          <p>{page.communicationsLead}</p>
        </div>
        <div className="article-list">
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <p style={{ marginTop: "1.25rem" }}>
          <Link href={page.communicationsLink.href} className="btn btn--solid">
            {page.communicationsLink.label}
          </Link>
        </p>
      </section>
    </>
  );
}
