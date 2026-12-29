import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isEditorAuthenticated } from "@/lib/editor-auth";
import {
  isEditorPageId,
  listCommunications,
  loadEditorPage,
} from "@/lib/editor-documents";
import { saveEditorSection } from "../actions";

export const metadata: Metadata = {
  title: "Édition",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ enregistre?: string }>;
};

function Field({
  label,
  name,
  defaultValue,
  multiline = false,
  required = true,
}: {
  label: string;
  name: string;
  defaultValue: string;
  multiline?: boolean;
  required?: boolean;
}) {
  return (
    <label className="editor-field">
      <span>{label}</span>
      {multiline ? (
        <textarea name={name} defaultValue={defaultValue} rows={4} required={required} />
      ) : (
        <input name={name} defaultValue={defaultValue} required={required} />
      )}
    </label>
  );
}

export default async function EditionSectionPage({ params, searchParams }: Props) {
  if (!(await isEditorAuthenticated())) redirect("/edition");
  const { section } = await params;
  const { enregistre } = await searchParams;
  if (!isEditorPageId(section)) notFound();

  if (section === "communications") {
    const articles = listCommunications();
    return (
      <section className="section">
        <p>
          <Link href="/edition">← Édition</Link>
        </p>
        <h1 className="page-title">Communications</h1>
        <ul className="editor-index">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link href={`/edition/communications/${article.slug}`}>
                {article.date} — {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const page = loadEditorPage(section);

  return (
    <section className="section">
      <p>
        <Link href="/edition">← Édition</Link>
      </p>
      <h1 className="page-title">
        {section === "pied-de-page" ? "Pied de page" : "title" in page ? page.title : "Édition"}
      </h1>
      {enregistre ? (
        <p className="editor-saved" role="status">
          Enregistré dans le fichier Markdown.
        </p>
      ) : null}
      <form className="editor-form" action={saveEditorSection}>
        <input type="hidden" name="section" value={section} />
        {section === "accueil" && "kicker" in page ? (
          <>
            <Field label="Titre" name="title" defaultValue={page.title} />
            <Field label="Accroche" name="kicker" defaultValue={page.kicker} />
            <Field label="Texte" name="lead" defaultValue={page.lead} multiline />
            <Field label="Image d’en-tête" name="heroSrc" defaultValue={page.heroImage.src} />
            <Field label="Texte de l’image d’en-tête" name="heroAlt" defaultValue={page.heroImage.alt} />
            {page.actions.map((action, index) => (
              <Field
                key={action.href}
                label={`Lien ${index + 1}`}
                name={`action-label-${index}`}
                defaultValue={action.label}
              />
            ))}
            {page.gallery.map((image, index) => (
              <div className="editor-group" key={`${image.src}-${index}`}>
                <Field label={`Image ${index + 1}`} name={`gallery-src-${index}`} defaultValue={image.src} />
                <Field label={`Texte de l’image ${index + 1}`} name={`gallery-alt-${index}`} defaultValue={image.alt} required={false} />
              </div>
            ))}
            <Field label="Texte des buts" name="goalsLead" defaultValue={page.goalsLead} multiline />
            {page.goals.map((goal, index) => (
              <Field key={goal} label={`But ${index + 1}`} name={`goal-${index}`} defaultValue={goal} />
            ))}
            <Field label="Texte de l’historique" name="historyLead" defaultValue={page.historyLead} multiline />
            {page.history.map((item, index) => (
              <div className="editor-group" key={`${item.year}-${index}`}>
                <Field label={`Date ${index + 1}`} name={`history-year-${index}`} defaultValue={item.year} />
                <Field label={`Historique ${index + 1}`} name={`history-text-${index}`} defaultValue={item.text} multiline />
              </div>
            ))}
            <Field label="Lien de l’historique" name="historyLinkLabel" defaultValue={page.historyLink.label} />
            <Field label="Texte des communications" name="communicationsLead" defaultValue={page.communicationsLead} multiline />
            <Field label="Lien des communications" name="communicationsLinkLabel" defaultValue={page.communicationsLink.label} />
          </>
        ) : null}

        {section === "comite" && "members" in page ? (
          <>
            <Field label="Titre" name="title" defaultValue={page.title} />
            <Field label="Texte" name="lead" defaultValue={page.lead} multiline />
            {page.members.map((member, index) => (
              <div className="editor-group" key={`${member.role}-${index}`}>
                <Field label={`Fonction ${index + 1}`} name={`role-${index}`} defaultValue={member.role} />
                <Field label={`Nom ${index + 1}`} name={`name-${index}`} defaultValue={member.name} />
              </div>
            ))}
          </>
        ) : null}

        {section === "contact" && "addressLines" in page ? (
          <>
            <Field label="Titre" name="title" defaultValue={page.title} />
            <Field label="Texte" name="lead" defaultValue={page.lead} multiline />
            {page.addressLines.map((line, index) => (
              <Field
                key={`${line.text}-${index}`}
                label={`Adresse ${index + 1}`}
                name={`address-${index}`}
                defaultValue={line.text}
              />
            ))}
            <Field label="Courriel" name="emailLabel" defaultValue={page.email.label} />
          </>
        ) : null}

        {section === "medias" && "images" in page && "caption" in page ? (
          <>
            <Field label="Titre" name="title" defaultValue={page.title} />
            <Field label="Texte" name="lead" defaultValue={page.lead} multiline />
            {page.images.map((image, index) => (
              <div className="editor-group" key={`${image.src}-${index}`}>
                <Field label={`Image ${index + 1}`} name={`image-src-${index}`} defaultValue={image.src} />
                <Field label={`Texte de l’image ${index + 1}`} name={`image-alt-${index}`} defaultValue={image.alt} />
              </div>
            ))}
            <Field label="Légende" name="caption" defaultValue={page.caption} multiline />
          </>
        ) : null}

        {section === "parcours" && "events" in page ? (
          <>
            <Field label="Titre" name="title" defaultValue={page.title} />
            <Field label="Texte" name="lead" defaultValue={page.lead} multiline />
            <Field label="Note" name="note" defaultValue={page.note} multiline />
            <Field label="Texte du brevet" name="brevetLead" defaultValue={page.brevetLead} multiline />
            {page.events.map((event, index) => (
              <div className="editor-group" key={event.id}>
                <Field label={`Titre ${index + 1}`} name={`event-title-${index}`} defaultValue={event.title} />
                <Field label={`Date ${index + 1}`} name={`event-date-${index}`} defaultValue={event.dateLabel} />
                <Field label={`Texte ${index + 1}`} name={`event-summary-${index}`} defaultValue={event.summary} multiline />
                <Field
                  label={`Détail ${index + 1}`}
                  name={`event-detail-${index}`}
                  defaultValue={event.detail.join("\n\n")}
                  multiline
                />
              </div>
            ))}
            {page.brevetSteps.map((step, index) => (
              <div className="editor-group" key={step.id}>
                <Field label={`Brevet — titre ${index + 1}`} name={`brevet-title-${index}`} defaultValue={step.title} />
                <Field label={`Brevet — date ${index + 1}`} name={`brevet-date-${index}`} defaultValue={step.dateLabel} />
                <Field
                  label={`Brevet — texte ${index + 1}`}
                  name={`brevet-text-${index}`}
                  defaultValue={step.paragraphs.join("\n\n")}
                  multiline
                />
              </div>
            ))}
          </>
        ) : null}

        {section === "pied-de-page" && "brand" in page ? (
          <>
            <Field label="Nom" name="brand" defaultValue={page.brand} />
            <Field label="Organisation" name="organisation" defaultValue={page.organisation} />
            <Field label="Adresse" name="address" defaultValue={page.address} />
            {page.links.map((link, index) => (
              <Field
                key={link.href}
                label={`Lien ${index + 1}`}
                name={`link-${index}`}
                defaultValue={link.label}
              />
            ))}
            <Field label="Courriel" name="emailLabel" defaultValue={page.email.label} />
            <Field label="Note" name="note" defaultValue={page.note} multiline />
          </>
        ) : null}

        <button type="submit" className="btn btn--solid">
          Enregistrer
        </button>
      </form>
    </section>
  );
}
