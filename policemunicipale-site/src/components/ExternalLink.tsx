import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function ExternalLink({ href, children, className }: Props) {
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
