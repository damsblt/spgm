import type { Metadata } from "next";
import { getContactContent } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const page = getContactContent();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">{page.title}</h1>
          <p className="lede">{page.lead}</p>
        </section>
      </div>
      <section className="section">
        <div className="contact-block">
          <h2>{page.addressTitle}</h2>
          {page.addressLines.map((line) => (
            <p key={line.text}>
              {line.strong ? <strong>{line.text}</strong> : line.text}
            </p>
          ))}
          <h2 style={{ marginTop: "1.25rem" }}>{page.emailTitle}</h2>
          <p>
            <a className="btn btn--solid" href={page.email.href}>
              {page.email.label}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
