import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { isExternalHref, isPolicemunicipaleHref } from "@/lib/links";

const CONTENT_DIR = path.join(process.cwd(), "content");
const COMMUNICATIONS_DIR = path.join(CONTENT_DIR, "communications");
export const FALLBACK_FEATURED_IMAGE = "/og-image.jpg";

export type PageMeta = {
  slug: string;
  title: string;
  source?: string;
  body: string;
};

export type ArticleMeta = {
  slug: string;
  title: string;
  date?: string;
  source?: string;
  articleUrl?: string;
  excerpt: string;
  body: string;
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageFallback: boolean;
};

function stripMetaLines(raw: string): {
  title: string;
  source?: string;
  articleUrl?: string;
  date?: string;
  body: string;
} {
  const { content } = matter(raw);
  const lines = content.split("\n");
  let title = "";
  let source: string | undefined;
  let articleUrl: string | undefined;
  let date: string | undefined;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (!title && line.startsWith("# ")) {
      title = line.replace(/^#\s+/, "").replace(/^-+|-+$/g, "").trim();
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
  return { title: title || "Sans titre", source, articleUrl, date, body };
}

function rewriteImagePaths(markdown: string): string {
  return markdown
    .replace(/\]\(\.\.\/images\//g, "](/images/")
    .replace(/\]\(images\//g, "](/images/");
}

function firstImage(
  markdown: string,
): { src: string; alt: string } | undefined {
  const match = markdown.match(/!\[([^\]]*)\]\((\/images\/[^)]+)\)/);
  if (!match) return undefined;
  return { alt: match[1], src: match[2] };
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function urlsInBody(markdown: string): string[] {
  const withoutImages = markdown.replace(/!\[[^\]]*\]\([^)]+\)/g, "");
  const matches = withoutImages.match(/https?:\/\/[^\s)>\]]+/g) ?? [];
  return matches.map((url) => url.replace(/[.,;]+$/, ""));
}

function usableExternalUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  const href = unwrapFacebookEmbed(stripTrailingQuotes(url));
  if (!isExternalHref(href) || isPolicemunicipaleHref(href)) return undefined;
  return href;
}

export function resolveExternalArticleUrl(article: {
  source?: string;
  articleUrl?: string;
  body: string;
}): string | undefined {
  const fromArticle = usableExternalUrl(article.articleUrl);
  if (fromArticle) return fromArticle;

  const urls = urlsInBody(article.body);
  const press = urls.find((url) => {
    const host = hostOf(url);
    return Boolean(host) && host !== "policemunicipale.ch";
  });
  if (press) return press;
  return usableExternalUrl(article.source);
}

function plainPublishedText(markdown: string): string {
  return markdown
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[\]\([^)]+\)/g, " ");
}

function isSkippableParagraph(text: string): boolean {
  const value = text.trim();
  if (!value) return true;
  if (/^[-_*]{3,}$/.test(value.replace(/\s/g, ""))) return true;
  if (/^_+$/.test(value.replace(/[\s_]/g, ""))) return true;
  if (/^_{3,}$/.test(value.replace(/\s/g, ""))) return true;
  if (/^\d{1,2}[./]\d{1,2}[./]\d{2,4}$/.test(value)) return true;
  if (/^https?:\/\/\S+$/i.test(value)) return true;
  if (/^sources?\s*:/i.test(value)) return true;
  if (/^chers collègues( et amis)?,?$/i.test(value)) return true;
  if (/^[-–—]*\s*ci-dessous,/i.test(value)) return true;
  return false;
}

function cleanPublishedParagraph(text: string): string {
  return text
    .replace(/^#{1,6}\s*/, "")
    .replace(/^-->/, "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function firstPublishedSentence(text: string): string {
  let quoteDepth = 0;
  let inStraightQuote = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "«") quoteDepth++;
    else if (ch === "»") quoteDepth = Math.max(0, quoteDepth - 1);
    else if (ch === '"') inStraightQuote = !inStraightQuote;
    else if (
      (ch === "." || ch === "!" || ch === "?") &&
      quoteDepth === 0 &&
      !inStraightQuote
    ) {
      const next = text[i + 1];
      if (!next || /\s/.test(next)) {
        return text.slice(0, i + 1).trim();
      }
    }
  }
  return text.trim();
}

/** Chapô, or the first sentence already published in the article body. */
export function publishedSubtitle(markdown: string): string {
  const paragraphs = plainPublishedText(markdown)
    .split(/\n\s*\n/)
    .map((part) => ({
      heading: /^#{1,6}\s+/.test(part.trim()),
      text: cleanPublishedParagraph(part),
    }))
    .filter((part) => !isSkippableParagraph(part.text));

  if (paragraphs.length === 0) return "";

  const first = paragraphs[0];
  const prose = paragraphs.find((part) => !part.heading);
  const headingIsChapô =
    first.heading && (first.text.length > 140 || /[.!?]/.test(first.text));
  const chosen =
    first.heading && !headingIsChapô && prose ? prose.text : first.text;
  return firstPublishedSentence(chosen);
}

function stripTrailingQuotes(url: string): string {
  return url.replace(/["'\u201C\u201D\u2018\u2019]+$/g, "").trim();
}

function unwrapFacebookEmbed(url: string): string {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host !== "facebook.com" || !parsed.pathname.includes("/plugins/video.php")) {
      return url;
    }
    const embedded = parsed.searchParams.get("href");
    return embedded ? stripTrailingQuotes(embedded) : url;
  } catch {
    return url;
  }
}

/**
 * External destination for the preview list.
 * Never falls back to an internal /communications/[slug] route.
 */
export function externalCommunicationHref(article: {
  articleUrl?: string;
  source?: string;
}): string | undefined {
  for (const candidate of [article.articleUrl, article.source]) {
    const href = usableExternalUrl(candidate);
    if (href) return href;
  }
  return undefined;
}

function excerptFrom(markdown: string, max = 180): string {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}

export function getPage(slug: string): PageMeta | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = stripMetaLines(raw);
  return {
    slug,
    title: parsed.title,
    source: parsed.source,
    body: rewriteImagePaths(parsed.body),
  };
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(COMMUNICATIONS_DIR)) return [];
  const files = fs
    .readdirSync(COMMUNICATIONS_DIR)
    .filter((f) => f.endsWith(".md"));

  const articles = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(COMMUNICATIONS_DIR, file), "utf8");
    const parsed = stripMetaLines(raw);
    const body = rewriteImagePaths(parsed.body);
    const ownImage = firstImage(body);
    return {
      slug,
      title: parsed.title,
      date: parsed.date,
      source: parsed.source,
      articleUrl: resolveExternalArticleUrl({
        source: parsed.source,
        articleUrl: parsed.articleUrl,
        body,
      }),
      body,
      excerpt: excerptFrom(body),
      featuredImage: ownImage?.src ?? FALLBACK_FEATURED_IMAGE,
      featuredImageAlt: ownImage?.alt ?? "",
      featuredImageFallback: !ownImage,
    } satisfies ArticleMeta;
  });

  return articles.sort((a, b) => {
    const da = a.date ?? "";
    const db = b.date ?? "";
    const byDate = db.localeCompare(da);
    if (byDate !== 0) return byDate;
    return a.title.localeCompare(b.title, "fr");
  });
}

export function getArticle(slug: string): ArticleMeta | null {
  return getAllArticles().find((a) => a.slug === slug) ?? null;
}

export function formatDateFr(iso?: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-CH", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
