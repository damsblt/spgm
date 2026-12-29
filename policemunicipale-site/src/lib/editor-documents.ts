import fs from "fs";
import path from "path";
import {
  getAccueilContent,
  getComiteContent,
  getContactContent,
  getFooterContent,
  getMediasContent,
  getParcoursContent,
  type AccueilContent,
  type ComiteContent,
  type ContactContent,
  type FooterContent,
  type MediasContent,
  type ParcoursContent,
} from "@/lib/pages";

const CONTENT_DIR = path.join(process.cwd(), "content");
const COMMUNICATIONS_DIR = path.join(CONTENT_DIR, "communications");

export const EDITOR_PAGES = [
  { id: "accueil", label: "Accueil", href: "/" },
  { id: "comite", label: "Comité", href: "/comite" },
  { id: "contact", label: "Contact", href: "/contact" },
  { id: "medias", label: "Médias", href: "/medias" },
  { id: "parcours", label: "Parcours", href: "/parcours" },
  { id: "pied-de-page", label: "Pied de page", href: "/" },
  { id: "communications", label: "Communications", href: "/communications" },
] as const;

export type EditorPageId = (typeof EDITOR_PAGES)[number]["id"];

export type CommunicationDocument = {
  slug: string;
  title: string;
  date: string;
  source?: string;
  articleUrl?: string;
  body: string;
  image?: { alt: string; src: string };
};

function writeMarkdown(relativePath: string, markdown: string): void {
  const filePath = path.join(CONTENT_DIR, relativePath);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(CONTENT_DIR) + path.sep)) {
    throw new Error("Chemin de contenu refusé.");
  }
  fs.writeFileSync(resolved, markdown.endsWith("\n") ? markdown : `${markdown}\n`, "utf8");
}

function required(value: FormDataEntryValue | null, label: string): string {
  const text = String(value ?? "").trim();
  if (!text) throw new Error(`${label} est obligatoire.`);
  return text;
}

function optional(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim();
}

function linkLine(label: string, href: string): string {
  return `[${label}](${href})`;
}

function imageLine(alt: string, src: string): string {
  return `![${alt}](${src})`;
}

export function isEditorPageId(value: string): value is EditorPageId {
  return EDITOR_PAGES.some((page) => page.id === value);
}

export function loadEditorPage(id: Exclude<EditorPageId, "communications">) {
  switch (id) {
    case "accueil":
      return getAccueilContent();
    case "comite":
      return getComiteContent();
    case "contact":
      return getContactContent();
    case "medias":
      return getMediasContent();
    case "parcours":
      return getParcoursContent();
    case "pied-de-page":
      return getFooterContent();
  }
}

export function saveAccueil(form: FormData): void {
  const current = getAccueilContent();
  const next: AccueilContent = {
    ...current,
    title: required(form.get("title"), "Titre"),
    kicker: required(form.get("kicker"), "Accroche"),
    lead: required(form.get("lead"), "Chapô"),
    heroImage: {
      alt: required(form.get("heroAlt"), "Texte de l’image d’en-tête"),
      src: required(form.get("heroSrc"), "Image d’en-tête"),
    },
    goalsLead: required(form.get("goalsLead"), "Texte des buts"),
    goals: current.goals.map((_, index) =>
      required(form.get(`goal-${index}`), `But ${index + 1}`),
    ),
    historyLead: required(form.get("historyLead"), "Texte de l’historique"),
    history: current.history.map((item, index) => ({
      year: required(form.get(`history-year-${index}`), `Année ${index + 1}`),
      text: required(form.get(`history-text-${index}`), `Historique ${index + 1}`),
    })),
    communicationsLead: required(
      form.get("communicationsLead"),
      "Texte des communications",
    ),
    gallery: current.gallery.map((image, index) => ({
      alt: optional(form.get(`gallery-alt-${index}`)),
      src: required(form.get(`gallery-src-${index}`), `Image ${index + 1}`),
    })),
    actions: current.actions.map((action, index) => ({
      label: required(form.get(`action-label-${index}`), `Lien ${index + 1}`),
      href: action.href,
    })),
    historyLink: {
      label: required(form.get("historyLinkLabel"), "Lien de l’historique"),
      href: current.historyLink.href,
    },
    communicationsLink: {
      label: required(
        form.get("communicationsLinkLabel"),
        "Lien des communications",
      ),
      href: current.communicationsLink.href,
    },
  };

  const markdown = [
    `# ${next.title}`,
    "",
    next.kicker,
    "",
    next.lead,
    "",
    ...next.actions.map((action) => `- ${linkLine(action.label, action.href)}`),
    "",
    imageLine(next.heroImage.alt, next.heroImage.src),
    "",
    "## Galerie",
    "",
    ...next.gallery.flatMap((image) => [imageLine(image.alt, image.src), ""]),
    "## Buts du syndicat",
    "",
    next.goalsLead,
    "",
    ...next.goals.map((goal) => `- ${goal}`),
    "",
    "## Historique",
    "",
    next.historyLead,
    "",
    ...next.history.map((item) => `- **${item.year}** ${item.text}`),
    "",
    linkLine(next.historyLink.label, next.historyLink.href),
    "",
    "## Dernières communications",
    "",
    next.communicationsLead,
    "",
    linkLine(next.communicationsLink.label, next.communicationsLink.href),
    "",
  ].join("\n");

  writeMarkdown("accueil.md", markdown);
}

export function saveComite(form: FormData): void {
  const current = getComiteContent();
  const next: ComiteContent = {
    title: required(form.get("title"), "Titre"),
    lead: required(form.get("lead"), "Chapô"),
    members: current.members.map((_, index) => ({
      role: required(form.get(`role-${index}`), `Fonction ${index + 1}`),
      name: required(form.get(`name-${index}`), `Nom ${index + 1}`),
    })),
  };
  const markdown = [
    `# ${next.title}`,
    "",
    next.lead,
    "",
    ...next.members.map((member) => `- **${member.role}** ${member.name}`),
    "",
  ].join("\n");
  writeMarkdown("comite.md", markdown);
}

export function saveContact(form: FormData): void {
  const current = getContactContent();
  const next: ContactContent = {
    ...current,
    title: required(form.get("title"), "Titre"),
    lead: required(form.get("lead"), "Chapô"),
    addressLines: current.addressLines.map((line, index) => ({
      strong: line.strong,
      text: required(form.get(`address-${index}`), `Adresse ${index + 1}`),
    })),
    email: {
      label: required(form.get("emailLabel"), "Courriel"),
      href: current.email.href,
    },
  };
  const markdown = [
    `# ${next.title}`,
    "",
    next.lead,
    "",
    "## Adresse",
    "",
    ...next.addressLines.flatMap((line) => [
      line.strong ? `**${line.text}**` : line.text,
      "",
    ]),
    "## Courriel",
    "",
    linkLine(next.email.label, next.email.href),
    "",
  ].join("\n");
  writeMarkdown("contact.md", markdown);
}

export function saveMedias(form: FormData): void {
  const current = getMediasContent();
  const next: MediasContent = {
    title: required(form.get("title"), "Titre"),
    lead: required(form.get("lead"), "Chapô"),
    caption: required(form.get("caption"), "Légende"),
    images: current.images.map((_, index) => ({
      alt: required(form.get(`image-alt-${index}`), `Texte de l’image ${index + 1}`),
      src: required(form.get(`image-src-${index}`), `Image ${index + 1}`),
    })),
  };
  const markdown = [
    `# ${next.title}`,
    "",
    next.lead,
    "",
    ...next.images.flatMap((image) => [imageLine(image.alt, image.src), ""]),
    next.caption,
    "",
  ].join("\n");
  writeMarkdown("medias.md", markdown);
}

export function saveFooter(form: FormData): void {
  const current = getFooterContent();
  const next: FooterContent = {
    brand: required(form.get("brand"), "Nom"),
    organisation: required(form.get("organisation"), "Organisation"),
    address: required(form.get("address"), "Adresse"),
    note: required(form.get("note"), "Note"),
    links: current.links.map((link, index) => ({
      href: link.href,
      label: required(form.get(`link-${index}`), `Lien ${index + 1}`),
    })),
    email: {
      href: current.email.href,
      label: required(form.get("emailLabel"), "Courriel"),
    },
  };
  const markdown = [
    "# Pied de page",
    "",
    next.brand,
    "",
    next.organisation,
    "",
    next.address,
    "",
    ...next.links.flatMap((link) => [linkLine(link.label, link.href), ""]),
    linkLine(next.email.label, next.email.href),
    "",
    next.note,
    "",
  ].join("\n");
  writeMarkdown("pied-de-page.md", markdown);
}

function sourceLines(sources?: { label: string; href: string }[]): string[] {
  if (!sources || sources.length === 0) return [];
  return [
    "",
    "#### Sources",
    "",
    ...sources.map((source) => `- ${linkLine(source.label, source.href)}`),
  ];
}

export function saveParcours(form: FormData): void {
  const current = getParcoursContent();
  const next: ParcoursContent = {
    ...current,
    title: required(form.get("title"), "Titre"),
    lead: required(form.get("lead"), "Chapô"),
    note: required(form.get("note"), "Note"),
    brevetLead: required(form.get("brevetLead"), "Texte du brevet"),
    events: current.events.map((event, index) => ({
      ...event,
      title: required(form.get(`event-title-${index}`), `Titre de l’étape ${index + 1}`),
      dateLabel: required(form.get(`event-date-${index}`), `Date de l’étape ${index + 1}`),
      summary: required(form.get(`event-summary-${index}`), `Texte de l’étape ${index + 1}`),
      detail: required(form.get(`event-detail-${index}`), `Détail de l’étape ${index + 1}`)
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean),
    })),
    brevetSteps: current.brevetSteps.map((step, index) => ({
      ...step,
      title: required(form.get(`brevet-title-${index}`), `Titre du brevet ${index + 1}`),
      dateLabel: required(form.get(`brevet-date-${index}`), `Date du brevet ${index + 1}`),
      paragraphs: required(
        form.get(`brevet-text-${index}`),
        `Texte du brevet ${index + 1}`,
      )
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean),
    })),
  };

  const lines = [
    `# ${next.title}`,
    "",
    next.lead,
    "",
    "## Note",
    "",
    next.note,
    "",
    "## Demande de brevet fédéral",
    "",
    next.brevetLead,
    "",
    "## Types d’étapes",
    "",
    ...next.kinds.map((kind) => `- ${kind.id}: ${kind.label}`),
    "",
    "## Chronologie",
    "",
  ];

  for (const event of next.events) {
    lines.push(
      `### ${event.title}`,
      "",
      `- Identifiant: ${event.id}`,
      `- Date: ${event.dateLabel}`,
      `- Tri: ${event.sortDate}`,
      `- Année: ${event.year}`,
      `- Type: ${event.kind}`,
      "",
      event.summary,
      "",
      "#### Détail",
      "",
      event.detail.join("\n\n"),
      ...sourceLines(event.sources),
      "",
    );
  }

  lines.push("## Étapes du brevet", "");
  for (const step of next.brevetSteps) {
    lines.push(
      `### ${step.title}`,
      "",
      `- Identifiant: ${step.id}`,
      `- Date: ${step.dateLabel}`,
    );
    if (step.undocumented) lines.push("- Non documenté: oui");
    lines.push("", step.paragraphs.join("\n\n"), ...sourceLines(step.sources), "");
  }

  writeMarkdown("parcours.md", lines.join("\n"));
}

function communicationPath(slug: string): string {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error("Article inconnu.");
  }
  return path.join(COMMUNICATIONS_DIR, `${slug}.md`);
}

function firstBodyImage(body: string): { alt: string; src: string } | undefined {
  const match = body.match(/!\[([^\]]*)\]\(([^)]+)\)/);
  if (!match) return undefined;
  return { alt: match[1], src: match[2] };
}

export function listCommunications(): CommunicationDocument[] {
  if (!fs.existsSync(COMMUNICATIONS_DIR)) return [];
  return fs
    .readdirSync(COMMUNICATIONS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readCommunication(file.replace(/\.md$/, "")))
    .filter((item): item is CommunicationDocument => Boolean(item))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "fr"));
}

export function readCommunication(slug: string): CommunicationDocument | null {
  const filePath = communicationPath(slug);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
  const lines = raw.split("\n");
  let title = "";
  let source: string | undefined;
  let articleUrl: string | undefined;
  let date = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (!title && line.startsWith("# ")) {
      title = line.replace(/^#\s+/, "").trim();
      i++;
      continue;
    }
    const sourceMatch = line.match(/^\*\*Source:\*\*\s*(.+)$/i);
    if (sourceMatch) {
      source = sourceMatch[1].trim();
      i++;
      continue;
    }
    const articleMatch = line.match(/^\*\*Article:\*\*\s*(.+)$/i);
    if (articleMatch) {
      articleUrl = articleMatch[1].trim();
      i++;
      continue;
    }
    const dateMatch = line.match(/^\*\*Date:\*\*\s*(.+)$/i);
    if (dateMatch) {
      date = dateMatch[1].trim();
      i++;
      continue;
    }
    if (line === "---") {
      i++;
      break;
    }
    break;
  }
  const body = lines.slice(i).join("\n").trim();
  return {
    slug,
    title: title || "Sans titre",
    date,
    source,
    articleUrl,
    body,
    image: firstBodyImage(body),
  };
}

export function saveCommunication(slug: string, form: FormData): void {
  const current = readCommunication(slug);
  if (!current) throw new Error("Article introuvable.");
  const title = required(form.get("title"), "Titre");
  const date = required(form.get("date"), "Date");
  let body = required(form.get("body"), "Texte");
  const imageSrc = optional(form.get("imageSrc"));
  if (current.image && imageSrc) {
    body = body.replace(/!\[[^\]]*\]\([^)]+\)/, (match) =>
      match.replace(/\([^)]+\)$/, `(${imageSrc})`),
    );
  }

  const header = [`# ${title}`, ""];
  if (current.source) header.push(`**Source:** ${current.source}`);
  if (current.articleUrl) header.push(`**Article:** ${current.articleUrl}`);
  header.push(`**Date:** ${date}`, "", "---", "", body, "");
  writeMarkdown(path.join("communications", `${slug}.md`), header.join("\n"));
}

export function saveEditorPage(
  id: Exclude<EditorPageId, "communications">,
  form: FormData,
): void {
  switch (id) {
    case "accueil":
      saveAccueil(form);
      return;
    case "comite":
      saveComite(form);
      return;
    case "contact":
      saveContact(form);
      return;
    case "medias":
      saveMedias(form);
      return;
    case "parcours":
      saveParcours(form);
      return;
    case "pied-de-page":
      saveFooter(form);
      return;
  }
}
