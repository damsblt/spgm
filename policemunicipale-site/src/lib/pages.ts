import fs from "fs";
import path from "path";
import type { ParcoursEvent, ParcoursKind } from "@/lib/parcours";
import type { ParcoursBrevetStep } from "@/lib/parcours-brevet";

const CONTENT_DIR = path.join(process.cwd(), "content");

const PARCOURS_KIND_IDS: ParcoursKind[] = [
  "legislatif",
  "audition",
  "administratif",
  "syndical",
];

export type ContentLink = {
  label: string;
  href: string;
};

export type ContentImage = {
  src: string;
  alt: string;
};

export type AccueilContent = {
  title: string;
  kicker: string;
  lead: string;
  heroImage: ContentImage;
  actions: ContentLink[];
  gallery: ContentImage[];
  goalsTitle: string;
  goalsLead: string;
  goals: string[];
  historyTitle: string;
  historyLead: string;
  history: { year: string; text: string }[];
  historyLink: ContentLink;
  communicationsTitle: string;
  communicationsLead: string;
  communicationsLink: ContentLink;
};

export type ComiteContent = {
  title: string;
  lead: string;
  members: { role: string; name: string }[];
};

export type ContactContent = {
  title: string;
  lead: string;
  addressTitle: string;
  addressLines: { text: string; strong: boolean }[];
  emailTitle: string;
  email: ContentLink;
};

export type MediasContent = {
  title: string;
  lead: string;
  images: ContentImage[];
  caption: string;
};

export type FooterContent = {
  brand: string;
  organisation: string;
  address: string;
  links: ContentLink[];
  email: ContentLink;
  note: string;
};

export type ParcoursContent = {
  title: string;
  lead: string;
  note: string;
  brevetTitle: string;
  brevetLead: string;
  kinds: { id: ParcoursKind; label: string }[];
  events: ParcoursEvent[];
  brevetSteps: ParcoursBrevetStep[];
};

function readMarkdown(slug: string): string {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Fichier de contenu introuvable : content/${slug}.md`);
  }
  return fs
    .readFileSync(filePath, "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

function fail(slug: string, message: string): never {
  throw new Error(`content/${slug}.md : ${message}`);
}

function splitDocument(markdown: string): {
  title: string;
  preamble: string;
  sections: { heading: string; body: string }[];
} {
  const lines = markdown.split("\n");
  let title = "";
  let i = 0;
  while (i < lines.length && !lines[i].trim()) i++;
  if (lines[i]?.startsWith("# ")) {
    title = lines[i].replace(/^#\s+/, "").trim();
    i++;
  }
  const rest = lines.slice(i).join("\n");
  const parts = rest.split(/^## /m);
  const preamble = (parts[0] ?? "").trim();
  const sections = parts.slice(1).map((part) => {
    const newline = part.indexOf("\n");
    if (newline === -1) return { heading: part.trim(), body: "" };
    return {
      heading: part.slice(0, newline).trim(),
      body: part.slice(newline + 1).trim(),
    };
  });
  return { title, preamble, sections };
}

function sectionBody(
  slug: string,
  sections: { heading: string; body: string }[],
  heading: string,
): string {
  const section = sections.find((item) => item.heading === heading);
  if (!section) fail(slug, `section « ${heading} » manquante`);
  return section.body;
}

function blocks(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function listItems(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim());
}

function parseLink(value: string): ContentLink | null {
  const match = value.trim().match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if (!match) return null;
  return { label: match[1], href: match[2] };
}

function parseImage(value: string): ContentImage | null {
  const match = value.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
  if (!match) return null;
  return { alt: match[1], src: match[2] };
}

function requireLink(slug: string, value: string, label: string): ContentLink {
  const link = parseLink(value);
  if (!link) fail(slug, `${label} doit être un lien Markdown [texte](cible)`);
  return link;
}

function requireImage(slug: string, value: string, label: string): ContentImage {
  const image = parseImage(value);
  if (!image) fail(slug, `${label} doit être une image Markdown ![texte](chemin)`);
  return image;
}

function firstParagraph(text: string): string {
  return blocks(text).find((block) => !block.startsWith("- ") && !block.startsWith("![")) ?? "";
}

function leftoverLink(text: string): ContentLink | null {
  for (const block of blocks(text)) {
    const link = parseLink(block);
    if (link) return link;
  }
  return null;
}

function parseBoldLeadItem(item: string): { lead: string; text: string } | null {
  const match = item.match(/^\*\*(.+?)\*\*\s+(.+)$/);
  if (!match) return null;
  return { lead: match[1].trim(), text: match[2].trim() };
}

function metaValue(lines: string[], key: string): string | undefined {
  const prefix = `- ${key}:`;
  const line = lines.find((item) => item.toLowerCase().startsWith(prefix.toLowerCase()));
  if (!line) return undefined;
  return line.slice(prefix.length).trim();
}

function splitH3(body: string): { title: string; body: string }[] {
  return body
    .split(/^### /m)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const newline = part.indexOf("\n");
      if (newline === -1) return { title: part.trim(), body: "" };
      return {
        title: part.slice(0, newline).trim(),
        body: part.slice(newline + 1).trim(),
      };
    });
}

function splitH4(body: string): {
  preamble: string;
  sections: { heading: string; body: string }[];
} {
  const parts = body.split(/^#### /m);
  const preamble = (parts[0] ?? "").trim();
  const sections = parts.slice(1).map((part) => {
    const newline = part.indexOf("\n");
    if (newline === -1) return { heading: part.trim(), body: "" };
    return {
      heading: part.slice(0, newline).trim(),
      body: part.slice(newline + 1).trim(),
    };
  });
  return { preamble, sections };
}

function parseSources(body: string): { label: string; href: string }[] {
  return listItems(body).map((item) => {
    const link = parseLink(item);
    if (!link) {
      throw new Error(`source invalide : ${item}`);
    }
    return link;
  });
}

function isParcoursKind(value: string): value is ParcoursKind {
  return PARCOURS_KIND_IDS.includes(value as ParcoursKind);
}

export function getAccueilContent(): AccueilContent {
  const slug = "accueil";
  const { title, preamble, sections } = splitDocument(readMarkdown(slug));
  if (!title) fail(slug, "titre # manquant");

  const preambleBlocks = blocks(preamble);
  const kicker = preambleBlocks[0];
  const lead = preambleBlocks[1];
  if (!kicker || !lead) fail(slug, "accroche ou chapô manquant");

  const actions = listItems(preamble).map((item) =>
    requireLink(slug, item, "lien d’action"),
  );
  const heroBlock = preambleBlocks.find((block) => block.startsWith("!["));
  if (!heroBlock) fail(slug, "image d’en-tête manquante");
  const heroImage = requireImage(slug, heroBlock, "image d’en-tête");

  const gallery = blocks(sectionBody(slug, sections, "Galerie"))
    .map((block) => parseImage(block))
    .filter((image): image is ContentImage => Boolean(image));
  if (gallery.length === 0) fail(slug, "galerie vide");

  const goalsBody = sectionBody(slug, sections, "Buts du syndicat");
  const goalsLead = firstParagraph(goalsBody);
  const goals = listItems(goalsBody);
  if (!goalsLead || goals.length === 0) fail(slug, "buts incomplets");

  const historyBody = sectionBody(slug, sections, "Historique");
  const historyLead = firstParagraph(historyBody);
  const history = listItems(historyBody).map((item) => {
    const parsed = parseBoldLeadItem(item);
    if (!parsed) fail(slug, `ligne d’historique invalide : ${item}`);
    return { year: parsed.lead, text: parsed.text };
  });
  const historyLink = leftoverLink(historyBody);
  if (!historyLead || history.length === 0 || !historyLink) {
    fail(slug, "historique incomplet");
  }

  const communicationsBody = sectionBody(slug, sections, "Dernières communications");
  const communicationsLead = firstParagraph(communicationsBody);
  const communicationsLink = leftoverLink(communicationsBody);
  if (!communicationsLead || !communicationsLink) {
    fail(slug, "bloc des communications incomplet");
  }

  return {
    title,
    kicker,
    lead,
    heroImage,
    actions,
    gallery,
    goalsTitle: "Buts du syndicat",
    goalsLead,
    goals,
    historyTitle: "Historique",
    historyLead,
    history,
    historyLink,
    communicationsTitle: "Dernières communications",
    communicationsLead,
    communicationsLink,
  };
}

export function getComiteContent(): ComiteContent {
  const slug = "comite";
  const { title, preamble } = splitDocument(readMarkdown(slug));
  if (!title) fail(slug, "titre # manquant");
  const lead = firstParagraph(preamble);
  const members = listItems(preamble).map((item) => {
    const parsed = parseBoldLeadItem(item);
    if (!parsed) fail(slug, `membre invalide : ${item}`);
    return { role: parsed.lead, name: parsed.text };
  });
  if (!lead || members.length === 0) fail(slug, "comité incomplet");
  return { title, lead, members };
}

export function getContactContent(): ContactContent {
  const slug = "contact";
  const { title, preamble, sections } = splitDocument(readMarkdown(slug));
  if (!title) fail(slug, "titre # manquant");
  const lead = firstParagraph(preamble);
  const addressTitle = "Adresse";
  const emailTitle = "Courriel";
  const addressLines = blocks(sectionBody(slug, sections, addressTitle)).map(
    (block) => {
      const strong = block.match(/^\*\*(.+)\*\*$/);
      return strong
        ? { text: strong[1].trim(), strong: true }
        : { text: block, strong: false };
    },
  );
  const emailBlock = firstParagraph(sectionBody(slug, sections, emailTitle))
    || listItems(sectionBody(slug, sections, emailTitle))[0]
    || sectionBody(slug, sections, emailTitle);
  const email = requireLink(slug, emailBlock, "courriel");
  if (!lead || addressLines.length === 0) fail(slug, "contact incomplet");
  return { title, lead, addressTitle, addressLines, emailTitle, email };
}

export function getMediasContent(): MediasContent {
  const slug = "medias";
  const { title, preamble } = splitDocument(readMarkdown(slug));
  if (!title) fail(slug, "titre # manquant");
  const lead = firstParagraph(preamble);
  const images = blocks(preamble)
    .map((block) => parseImage(block))
    .filter((image): image is ContentImage => Boolean(image));
  const caption =
    blocks(preamble).find(
      (block) =>
        block !== lead && !parseImage(block) && !block.startsWith("- "),
    ) ?? "";
  if (!lead || images.length === 0 || !caption) fail(slug, "médias incomplets");
  return { title, lead, images, caption };
}

export function getFooterContent(): FooterContent {
  const slug = "pied-de-page";
  const { preamble } = splitDocument(readMarkdown(slug));
  const textBlocks = blocks(preamble).filter((block) => !parseLink(block));
  const links = blocks(preamble)
    .map((block) => parseLink(block))
    .filter((link): link is ContentLink => Boolean(link));
  const email = links.find((link) => link.href.startsWith("mailto:"));
  const navLinks = links.filter((link) => !link.href.startsWith("mailto:"));
  if (textBlocks.length < 4 || !email || navLinks.length === 0) {
    fail(slug, "pied de page incomplet");
  }
  return {
    brand: textBlocks[0],
    organisation: textBlocks[1],
    address: textBlocks[2],
    links: navLinks,
    email,
    note: textBlocks[3],
  };
}

function parseParcoursEvent(slug: string, title: string, body: string): ParcoursEvent {
  const { preamble, sections } = splitH4(body);
  const lines = preamble.split("\n").map((line) => line.trim()).filter(Boolean);
  const id = metaValue(lines, "Identifiant");
  const dateLabel = metaValue(lines, "Date");
  const sortDate = metaValue(lines, "Tri");
  const year = metaValue(lines, "Année");
  const kind = metaValue(lines, "Type");
  const summary = lines.filter((line) => !line.startsWith("- ")).join(" ").trim();
  if (!id || !dateLabel || !sortDate || !year || !kind || !summary) {
    fail(slug, `étape incomplète : ${title}`);
  }
  if (!isParcoursKind(kind)) fail(slug, `type inconnu pour ${title} : ${kind}`);

  const detailBody = sections.find((section) => section.heading === "Détail")?.body;
  if (!detailBody) fail(slug, `détail manquant : ${title}`);
  const detail = blocks(detailBody);
  if (detail.length === 0) fail(slug, `détail vide : ${title}`);

  const sourcesBody = sections.find((section) => section.heading === "Sources")?.body;
  const sources = sourcesBody ? parseSources(sourcesBody) : undefined;

  return {
    id,
    sortDate,
    dateLabel,
    year,
    kind,
    title,
    summary,
    detail,
    sources,
  };
}

function parseBrevetStep(
  slug: string,
  title: string,
  body: string,
): ParcoursBrevetStep {
  const { preamble, sections } = splitH4(body);
  const lines = preamble.split("\n").map((line) => line.trim()).filter(Boolean);
  const id = metaValue(lines, "Identifiant");
  const dateLabel = metaValue(lines, "Date");
  const undocumented = metaValue(lines, "Non documenté");
  const paragraphs = blocks(
    lines.filter((line) => !line.startsWith("- ")).join("\n\n"),
  );
  if (!id || !dateLabel || paragraphs.length === 0) {
    fail(slug, `étape de brevet incomplète : ${title}`);
  }
  const sourcesBody = sections.find((section) => section.heading === "Sources")?.body;
  return {
    id,
    dateLabel,
    title,
    paragraphs,
    undocumented: undocumented?.toLowerCase() === "oui" ? true : undefined,
    sources: sourcesBody ? parseSources(sourcesBody) : undefined,
  };
}

export function getParcoursContent(): ParcoursContent {
  const slug = "parcours";
  const { title, preamble, sections } = splitDocument(readMarkdown(slug));
  if (!title) fail(slug, "titre # manquant");
  const lead = firstParagraph(preamble);
  const note = firstParagraph(sectionBody(slug, sections, "Note"));
  const brevetTitle = "Demande de brevet fédéral";
  const brevetLead = firstParagraph(sectionBody(slug, sections, brevetTitle));
  const kinds = listItems(sectionBody(slug, sections, "Types d’étapes")).map(
    (item) => {
      const match = item.match(/^([a-z]+):\s+(.+)$/);
      if (!match || !isParcoursKind(match[1])) {
        fail(slug, `type d’étape invalide : ${item}`);
      }
      return { id: match[1], label: match[2].trim() };
    },
  );
  const events = splitH3(sectionBody(slug, sections, "Chronologie")).map((item) =>
    parseParcoursEvent(slug, item.title, item.body),
  );
  const brevetSteps = splitH3(sectionBody(slug, sections, "Étapes du brevet")).map(
    (item) => parseBrevetStep(slug, item.title, item.body),
  );
  if (!lead || !note || !brevetLead || kinds.length === 0 || events.length === 0) {
    fail(slug, "page parcours incomplète");
  }
  return {
    title,
    lead,
    note,
    brevetTitle,
    brevetLead,
    kinds,
    events,
    brevetSteps,
  };
}
