"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink } from "@/components/ExternalLink";
import { isPolicemunicipaleHref } from "@/lib/links";
import {
  kindLabel,
  type ParcoursEvent,
  type ParcoursKind,
} from "@/lib/parcours";

type Filter = "tous" | ParcoursKind;

type KindOption = { id: ParcoursKind; label: string };

function EventDetail({
  event,
  hint,
  kinds,
}: {
  event: ParcoursEvent;
  hint: string;
  kinds: KindOption[];
}) {
  return (
    <>
      <p className="parcours-detail__kicker">
        {event.dateLabel} · {kindLabel(event.kind, kinds)}
      </p>
      <h2>{event.title}</h2>
      {event.detail.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {event.sources &&
      event.sources.some((source) => !isPolicemunicipaleHref(source.href)) ? (
        <ul className="parcours-detail__sources">
          {event.sources
            .filter((source) => !isPolicemunicipaleHref(source.href))
            .map((source) => (
              <li key={source.href}>
                <ExternalLink href={source.href}>{source.label}</ExternalLink>
              </li>
            ))}
        </ul>
      ) : null}
      <p className="parcours-detail__hint">{hint}</p>
    </>
  );
}

export function ParcoursTimeline({
  events: allEvents,
  kinds,
}: {
  events: ParcoursEvent[];
  kinds: KindOption[];
}) {
  const [filter, setFilter] = useState<Filter>("tous");
  const [activeId, setActiveId] = useState(allEvents[0]?.id ?? "");
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const skipScroll = useRef(true);

  const events = useMemo(() => {
    const list =
      filter === "tous"
        ? [...allEvents]
        : allEvents.filter((event) => event.kind === filter);
    return list.sort((a, b) => a.sortDate.localeCompare(b.sortDate));
  }, [allEvents, filter]);

  const years = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const event of events) {
      if (!seen.has(event.year)) {
        seen.add(event.year);
        list.push(event.year);
      }
    }
    return list;
  }, [events]);

  useEffect(() => {
    if (!events.some((event) => event.id === activeId) && events[0]) {
      setActiveId(events[0].id);
      setPinnedId(null);
    }
  }, [events, activeId]);

  const previewId = hoveredId ?? pinnedId ?? activeId;
  const preview =
    events.find((event) => event.id === previewId) ?? events[0] ?? null;
  const selectedId = pinnedId ?? activeId;
  const activeIndex = Math.max(
    0,
    events.findIndex((event) => event.id === selectedId),
  );

  function selectEvent(event: ParcoursEvent, pin: boolean) {
    setActiveId(event.id);
    if (pin) setPinnedId(event.id);
  }

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    if (!window.matchMedia("(max-width: 860px)").matches) return;
    const id = pinnedId ?? activeId;
    const node = document.getElementById(`parcours-${id}`);
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [pinnedId, activeId]);

  function go(delta: number) {
    const next = events[activeIndex + delta];
    if (next) selectEvent(next, true);
  }

  function jumpYear(year: string) {
    const first = events.find((event) => event.year === year);
    if (first) selectEvent(first, true);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        go(1);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        go(-1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="parcours">
      <div className="parcours-toolbar">
        <div className="parcours-filters" role="group" aria-label="Filtrer par type">
          <button
            type="button"
            className={filter === "tous" ? "is-active" : undefined}
            onClick={() => setFilter("tous")}
          >
            Tous
          </button>
          {kinds.map((kind) => (
            <button
              key={kind.id}
              type="button"
              className={`parcours-filters__${kind.id}${
                filter === kind.id ? " is-active" : ""
              }`}
              onClick={() => setFilter(kind.id)}
            >
              {kind.label}
            </button>
          ))}
        </div>

        <div className="parcours-nav" aria-label="Navigation chronologique">
          <button
            type="button"
            className="btn btn--ghost-ink"
            onClick={() => go(-1)}
            disabled={activeIndex <= 0}
          >
            Précédent
          </button>
          <p className="parcours-nav__status">
            {events.length === 0
              ? "Aucune étape"
              : `${activeIndex + 1} / ${events.length}`}
          </p>
          <button
            type="button"
            className="btn btn--solid"
            onClick={() => go(1)}
            disabled={activeIndex >= events.length - 1}
          >
            Suivant
          </button>
        </div>
      </div>

      <ol className="parcours-years" aria-label="Aller à une année">
        {years.map((year) => (
          <li key={year}>
            <button type="button" onClick={() => jumpYear(year)}>
              {year}
            </button>
          </li>
        ))}
      </ol>

      <ul className="parcours-legend">
        {kinds.map((kind) => (
          <li key={kind.id}>
            <span className={`parcours-swatch parcours-swatch--${kind.id}`} />
            {kind.label}
          </li>
        ))}
      </ul>

      <div className="parcours-layout">
        <ol className="parcours-track">
          {events.map((event) => {
            const selected = selectedId === event.id;
            const hovered = hoveredId === event.id;
            return (
              <li
                key={event.id}
                id={`parcours-${event.id}`}
                className={`parcours-item parcours-item--${event.kind}${
                  selected ? " is-selected" : ""
                }${hovered ? " is-hovered" : ""}`}
              >
                <button
                  type="button"
                  className="parcours-item__btn"
                  aria-expanded={selected}
                  aria-controls={`parcours-inline-${event.id}`}
                  onMouseEnter={() => setHoveredId(event.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(event.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => selectEvent(event, true)}
                >
                  <span className="parcours-item__marker" aria-hidden="true" />
                  <span className="parcours-item__date">{event.dateLabel}</span>
                  <span
                    className={`parcours-item__kind parcours-item__kind--${event.kind}`}
                  >
                    {kindLabel(event.kind, kinds)}
                  </span>
                  <span className="parcours-item__title">{event.title}</span>
                  <span className="parcours-item__summary">{event.summary}</span>
                </button>
                {selected ? (
                  <div
                    id={`parcours-inline-${event.id}`}
                    className={`parcours-item__detail parcours-detail--${event.kind}`}
                  >
                    <EventDetail
                      event={event}
                      kinds={kinds}
                      hint="Touchez une autre étape pour en lire le détail. Précédent et Suivant suivent l’ordre chronologique."
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        {preview ? (
          <aside
            id="parcours-detail"
            className={`parcours-detail parcours-detail--${preview.kind}`}
            aria-live="polite"
          >
            <EventDetail
              event={preview}
              kinds={kinds}
              hint="Survolez une étape pour en lire le détail, ou cliquez pour la fixer. Les flèches du clavier passent à l’étape précédente ou suivante."
            />
          </aside>
        ) : null}
      </div>
    </div>
  );
}
