import type { ReactNode } from "react";
import { isPolicemunicipaleHref } from "@/lib/links";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function ExternalLink({ href, children, className }: Props) {
  if (isPolicemunicipaleHref(href)) {
    return <>{children}</>;
  }

  const classes = [
    "btn",
    className?.includes("btn--") ? null : "btn--solid",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <a
      className={classes}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
