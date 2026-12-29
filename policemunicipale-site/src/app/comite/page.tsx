import type { Metadata } from "next";
import { getComiteContent } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Le comité",
};

export default function ComitePage() {
  const page = getComiteContent();

  return (
    <>
      <div className="page-hero">
        <section className="section">
          <h1 className="page-title">{page.title}</h1>
          <p className="lede">{page.lead}</p>
        </section>
      </div>
      <section className="section">
        <div className="committee">
          {page.members.map((member) => (
            <div className="committee__row" key={`${member.role}-${member.name}`}>
              <div className="committee__role">{member.role}</div>
              <div className="committee__name">{member.name}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
