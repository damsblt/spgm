import type { Metadata } from "next";
import Link from "next/link";
import { EditorLoginForm } from "@/components/EditorLoginForm";
import {
  getEditorPassword,
  isEditorAuthenticated,
} from "@/lib/editor-auth";
import { EDITOR_PAGES } from "@/lib/editor-documents";
import { logoutEditor } from "./actions";

export const metadata: Metadata = {
  title: "Édition",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditionPage() {
  const configured = Boolean(getEditorPassword());
  const authenticated = await isEditorAuthenticated();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">Édition du contenu</h1>
          <p className="lede">
            Les textes enregistrés ici sont écrits dans les fichiers Markdown du
            site.
          </p>
        </section>
      </div>
      <section className="section">
        {!configured ? (
          <div className="notice">
            <p>
              L’éditeur n’est pas encore configuré. Définissez{" "}
              <code>EDITOR_PASSWORD</code> — localement dans{" "}
              <code>.env.local</code>, ou dans les variables d’environnement du
              serveur — puis redémarrez le site.
            </p>
          </div>
        ) : !authenticated ? (
          <div className="section--narrow" style={{ padding: 0 }}>
            <p>Saisissez le mot de passe d’édition pour modifier le contenu.</p>
            <EditorLoginForm />
          </div>
        ) : (
          <div className="editor-panel">
            <div className="members-panel__head">
              <p className="members-panel__status">Session d’édition active</p>
              <form action={logoutEditor}>
                <button type="submit" className="btn btn--ghost">
                  Se déconnecter
                </button>
              </form>
            </div>
            <ul className="editor-index">
              {EDITOR_PAGES.map((page) => (
                <li key={page.id}>
                  <Link href={`/edition/${page.id}`}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
