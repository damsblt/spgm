export type ParcoursBrevetStep = {
  id: string;
  dateLabel: string;
  title: string;
  paragraphs: string[];
  undocumented?: boolean;
  sources?: { label: string; href: string }[];
};
