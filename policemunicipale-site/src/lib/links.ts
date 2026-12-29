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
