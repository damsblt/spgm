import { ExternalLink } from "@/components/ExternalLink";
import { isPolicemunicipaleHref } from "@/lib/links";
import type { ParcoursBrevetStep } from "@/lib/parcours-brevet";

function withCaseNumber(text: string) {
  const parts = text.split("B-2051/2022");
  return parts.flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <span className="parcours-ref" key={`${text}-${index}`}>
            B-2051/2022
          </span>,
          part,
        ],
  );
}

export function ParcoursBrevetChronologie({
  steps,
}: {
  steps: ParcoursBrevetStep[];
}) {
  return (
    <ol className="parcours-track parcours-chain">
      {steps.map((step) => (
        <li
          key={step.id}
          id={`parcours-brevet-${step.id}`}
          className={`parcours-item ${
            step.undocumented
              ? "parcours-chain__item--undocumented"
              : step.id === "demande-2020"
                ? "parcours-chain__item--demande"
                : "parcours-item--administratif"
          }`}
        >
          <article className="parcours-chain__card">
            <span className="parcours-item__marker" aria-hidden="true" />
            <p className="parcours-item__date">{step.dateLabel}</p>
            <h3 className="parcours-item__title">{step.title}</h3>
            {step.paragraphs.map((paragraph) => (
              <p key={paragraph}>{withCaseNumber(paragraph)}</p>
            ))}
            {step.sources &&
            step.sources.some(
              (source) => !isPolicemunicipaleHref(source.href),
            ) ? (
              <ul className="parcours-detail__sources">
                {step.sources
                  .filter((source) => !isPolicemunicipaleHref(source.href))
                  .map((source) => (
                    <li key={source.href}>
                      <ExternalLink href={source.href}>
                        <span>{withCaseNumber(source.label)}</span>
                      </ExternalLink>
                    </li>
                  ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
