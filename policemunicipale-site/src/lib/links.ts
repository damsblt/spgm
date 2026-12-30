const INTERNAL_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "policemunicipale.vercel.app",
]);

export function isExternalHref(href: string | undefined | null): boolean {
  if (!href) return false;
  const value = href.trim();
  if (!value || value.startsWith("#")) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return false;
  if (/^(mailto|tel|sms):/i.test(value)) return false;

  try {
    const url = new URL(value, "https://policemunicipale.vercel.app");
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return !INTERNAL_HOSTS.has(url.hostname.replace(/^www\./, ""));
  } catch {
    return false;
  }
}

export function isMailOrTelHref(href: string | undefined | null): boolean {
  if (!href) return false;
  return /^(mailto|tel|sms):/i.test(href.trim());
}

const MEDIA_NAME_BY_HOST: Record<string, string> = {
  "lemanbleu.ch": "Léman Bleu",
  "20min.ch": "20 Minutes",
  "tdg.ch": "Tribune de Genève",
  "facebook.com": "Facebook",
  "onefm.ch": "One FM",
  "ghi.ch": "GHI",
  "geneve.ch": "Ville de Genève",
};

function hostFromHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Outlet name a reader would recognize, or the host when it is unknown. */
export function mediaNameFromHref(href: string): string {
  const host = hostFromHref(href);
  if (!host) return href;
  return MEDIA_NAME_BY_HOST[host] ?? host;
}

/** List-page button: keep the action, name the destination media. */
export function discoverArticleLabel(href: string): string {
  return `Découvrir l’article sur ${mediaNameFromHref(href)}`;
}

/** True when href points at policemunicipale.ch, including www and http. */
export function isPolicemunicipaleHref(
  href: string | undefined | null,
): boolean {
  if (!href) return false;
  const value = href.trim();
  if (!value) return false;
  try {
    const url = new URL(value, "https://policemunicipale.vercel.app");
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return url.hostname.replace(/^www\./, "") === "policemunicipale.ch";
  } catch {
    return /(?:^|\/\/)(?:www\.)?policemunicipale\.ch(?:[:/?#]|$)/i.test(value);
  }
}
