import Link from "next/link";
import { getFooterContent } from "@/lib/pages";

export function Footer() {
  const footer = getFooterContent();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__brand">{footer.brand}</p>
          <p>
            {footer.organisation}
            <br />
            {footer.address}
          </p>
        </div>
        <div className="site-footer__links">
          {footer.links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a className="btn btn--ghost" href={footer.email.href}>
            {footer.email.label}
          </a>
        </div>
        <p className="site-footer__note">{footer.note}</p>
      </div>
    </footer>
  );
}
