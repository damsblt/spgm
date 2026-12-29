export type ParcoursBrevetStep = {
  id: string;
  dateLabel: string;
  title: string;
  paragraphs: string[];
  undocumented?: boolean;
  sources?: { label: string; href: string }[];
};

const ARRET = {
  label: "Arrêt du Tribunal administratif fédéral B-2051/2022",
  href: "https://jurispub.admin.ch/publiws/download?decisionId=4b68d34c-eb97-4810-9892-b8649177aac2",
};

const DECISION_SEFRI = {
  label: "Décision du SEFRI, 15 septembre 2026",
  href: "/documents/decision-sefri-15-septembre-2026.pdf",
};

export const PARCOURS_BREVET_STEPS: ParcoursBrevetStep[] = [
  {
    id: "demande-2020",
    dateLabel: "26 novembre 2020",
    title: "Une demande est adressée à l’Institut suisse de police",
    paragraphs: [
      "Le 26 novembre 2020, une demande est adressée à l’Institut suisse de police pour que les agents des polices municipales genevoises puissent obtenir le brevet fédéral de policier.",
      "Le demandeur n’est pas nommé. Le 11 septembre 2024, le recours est attribué au Syndicat des polices municipales genevoises.",
    ],
    sources: [
      ARRET,
      {
        label: "Rhône FM, 11 septembre 2024",
        href: "https://www.rhonefm.ch/suisse/victoire-d-etape-pour-les-policiers-municipaux-genevois-647423",
      },
      {
        label: "Léman Bleu, 11 septembre 2024",
        href: "https://www.lemanbleu.ch/fr/Actualites/Geneve/Victoire-d-etape-pour-les-policiers-municipaux-genevois.html",
      },
    ],
  },
  {
    id: "commission-2022",
    dateLabel: "31 janvier 2022",
    title: "La Commission paritaire rejette la demande",
    paragraphs: [
      "Le 31 janvier 2022, la Commission paritaire des polices suisses rejette la demande.",
      "Les compétences partielles des assistants de sécurité publique de niveau 4 n’étaient pas suffisantes pour obtenir le certificat de policière ou policier de l’Institut suisse de police.",
    ],
    sources: [ARRET],
  },
  {
    id: "sefri-2022",
    dateLabel: "30 mars 2022",
    title: "Le SEFRI déclare le recours irrecevable",
    paragraphs: [
      "Le 30 mars 2022, le Secrétariat d’État à la formation, à la recherche et à l’innovation déclare le recours irrecevable.",
      "Le SEFRI s’est déclaré incompétent. La délivrance du certificat d’assistant de sécurité publique n’était pas de sa compétence, contrairement au brevet fédéral et au diplôme fédéral. Le SEFRI s’est mépris sur la nature de la demande, qui portait sur le brevet et non sur le certificat d’assistant de sécurité publique.",
    ],
    sources: [ARRET],
  },
  {
    id: "taf-2024",
    dateLabel: "29 août 2024",
    title: "Le Tribunal administratif fédéral annule l’irrecevabilité",
    paragraphs: [
      "Le 29 août 2024, le Tribunal administratif fédéral annule cette irrecevabilité et renvoie l’affaire au SEFRI.",
      "L’arrêt n’accorde pas le brevet. Il ne fixe aucun délai au SEFRI pour rendre sa nouvelle décision. Le SEFRI doit d’abord clarifier sa propre compétence.",
    ],
    sources: [ARRET],
  },
  {
    id: "sefri-2026",
    dateLabel: "15 septembre 2026",
    title: "Le SEFRI admet le recours et renvoie la cause à la CoPa",
    paragraphs: [
      "Le 15 septembre 2026, le SEFRI admet le recours formé par le Syndicat des Polices Municipales Genevoises. Il annule la décision de la CoPa du 31 janvier 2022.",
      "La cause est renvoyée à la CoPa pour qu’elle se prononce sur les demandes spécifiques du recourant, et qu’elle entre en discussion si nécessaire sur ces éléments. Le brevet n’est pas accordé. Aucun délai n’est fixé à la CoPa pour se prononcer.",
      "La CoPa avait été invitée à se prononcer sur les griefs du recours et avait refusé de prendre position.",
    ],
    sources: [DECISION_SEFRI],
  },
];
