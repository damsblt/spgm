import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import {
  isExternalHref,
  isMailOrTelHref,
  isPolicemunicipaleHref,
} from "@/lib/links";

function decodeHref(href: string): string {
  return href
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function appendClass(attrs: string, className: string): string {
  if (/\bclass\s*=/.test(attrs)) {
    return attrs.replace(
      /\bclass\s*=\s*(["'])(.*?)\1/,
      (_match, quote: string, value: string) =>
        `class=${quote}${value} ${className}${quote}`,
    );
  }
  return `${attrs} class="${className}"`;
}

function stripAttr(attrs: string, name: string): string {
  const pattern = new RegExp(`\\s${name}\\s*=\\s*(["']).*?\\1`, "gi");
  return attrs.replace(pattern, "");
}

export function rewriteOutboundLinks(html: string): string {
  return html.replace(
    /<a\b([^>]*)>([\s\S]*?)<\/a>/gi,
    (full, rawAttrs: string, inner: string) => {
      const hrefMatch = rawAttrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i);
      if (!hrefMatch) return full;

      const href = decodeHref(hrefMatch[2]);
      let attrs = rawAttrs;

      if (isPolicemunicipaleHref(href)) {
        return inner;
      }

      if (isExternalHref(href)) {
        attrs = stripAttr(attrs, "target");
        attrs = stripAttr(attrs, "rel");
        attrs = appendClass(attrs, "btn btn--solid");
        return `<a${attrs} target="_blank" rel="noopener noreferrer">${inner}</a>`;
      }

      if (isMailOrTelHref(href)) {
        attrs = stripAttr(attrs, "target");
        attrs = appendClass(attrs, "btn btn--ghost-ink");
        return `<a${attrs}>${inner}</a>`;
      }

      attrs = stripAttr(attrs, "target");
      return `<a${attrs}>${inner}</a>`;
    },
  );
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(markdown);
  return rewriteOutboundLinks(String(result));
}
