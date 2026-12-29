import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isEditorAuthenticated } from "@/lib/editor-auth";
import { readCommunication } from "@/lib/editor-documents";
import { saveEditorCommunication } from "../../actions";

export const metadata: Metadata = {
  title: "Édition",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ enregistre?: string }>;
};

export default async function EditionCommunicationPage({
  params,
  searchParams,
}: Props) {
  if (!(await isEditorAuthenticated())) redirect("/edition");
  const { slug } = await params;
  const { enregistre } = await searchParams;
  const article = readCommunication(slug);
  if (!article) notFound();

  return (
    <section className="section">
      <p>
        <Link href="/edition/communications">← Communications</Link>
      </p>
      <h1 className="page-title">{article.title}</h1>
      {enregistre ? (
        <p className="editor-saved" role="status">
          Enregistré dans le fichier Markdown.
        </p>
      ) : null}
      <form className="editor-form" action={saveEditorCommunication}>
        <input type="hidden" name="slug" value={article.slug} />
        <label className="editor-field">
          <span>Titre</span>
          <input name="title" defaultValue={article.title} required />
        </label>
        <label className="editor-field">
          <span>Date</span>
          <input name="date" defaultValue={article.date} required />
        </label>
        {article.image ? (
          <label className="editor-field">
            <span>Image</span>
            <input name="imageSrc" defaultValue={article.image.src} required />
          </label>
        ) : null}
        <label className="editor-field">
          <span>Texte</span>
          <textarea name="body" defaultValue={article.body} rows={16} required />
        </label>
        <button type="submit" className="btn btn--solid">
          Enregistrer
        </button>
      </form>
    </section>
  );
}
