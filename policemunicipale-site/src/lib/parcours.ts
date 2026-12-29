export type ParcoursKind =
  | "legislatif"
  | "audition"
  | "administratif"
  | "syndical";

export type ParcoursEvent = {
  id: string;
  /** ISO date used for chronological order. Year-only events use YYYY-01-01 or a known day. */
  sortDate: string;
  dateLabel: string;
  year: string;
  kind: ParcoursKind;
  title: string;
  summary: string;
  detail: string[];
  sources?: { label: string; href: string }[];
};

export function kindLabel(
  kind: ParcoursKind,
  kinds: { id: ParcoursKind; label: string }[],
): string {
  return kinds.find((item) => item.id === kind)?.label ?? kind;
}
