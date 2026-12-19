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

export const PARCOURS_KINDS: {
  id: ParcoursKind;
  label: string;
}[] = [
  { id: "legislatif", label: "Faits législatifs" },
  { id: "audition", label: "Auditions" },
  { id: "administratif", label: "Décisions administratives" },
  { id: "syndical", label: "Actions syndicales" },
];

export const PARCOURS_EVENTS: ParcoursEvent[] = [
  {
    id: "pl-7661-depot",
    sortDate: "1997-06-19",
    dateLabel: "19 juin 1997",
    year: "1997",
    kind: "legislatif",
    title: "Le Conseil d’État dépose le projet qui retire le titre de police",
    summary:
      "Dépôt du PL 7661 : abandon du titre « Police municipale » et de la notion de « policier ».",
    detail: [
      "Le 19 juin 1997, le Conseil d’État a déposé le projet de loi 7661. L’exposé des motifs, lu dans le Mémorial, indique qu’il convenait d’ancrer dans la loi une définition précise de la fonction de ces agents par rapport au corps de police, moyennant l’abandon du titre « Police municipale » ou de toute autre référence à la notion de « policier », au profit de l’appellation d’agents de sécurité municipaux.",
      "Le même exposé écrit que l’action sur le terrain ne justifiait toutefois pas le statut de policier. Ces textes de 1997 portent sur le statut et l’appellation. Ils ne parlent pas du brevet fédéral, qui n’existait pas encore.",
    ],
    sources: [
      {
        label: "Mémorial du 19 juin 1997",
        href: "https://ge.ch/grandconseil/memorial/seances/530407/32/3/",
      },
    ],
  },
  {
    id: "loi-7661-vigueur",
    sortDate: "1999-06-01",
    dateLabel: "1er juin 1999",
    year: "1999",
    kind: "legislatif",
    title: "La loi 7661 entre en vigueur",
    summary:
      "Entrée en vigueur de la loi issue du projet déposé en 1997. Le Grand Conseil l’avait adoptée le 5 novembre 1998.",
    detail: [
      "La loi 7661 est entrée en vigueur le 1er juin 1999. Elle fait suite au projet déposé par le Conseil d’État le 19 juin 1997. Le Grand Conseil l’avait adoptée le 5 novembre 1998.",
      "Elle a abandonné le titre « Police municipale » et toute référence à la notion de « policier », au profit de l’appellation d’agents de sécurité municipaux. Le règlement du Conseil d’État du 12 mai 1999, également en vigueur le 1er juin 1999, a placé leur formation sous l’autorité de la gendarmerie. Le brevet fédéral n’existait pas encore.",
    ],
    sources: [
      {
        label: "Mémorial du 5 novembre 1998",
        href: "https://ge.ch/grandconseil/memorial/seances/540201/45/3/",
      },
      {
        label: "Exposé des motifs du PL 10178",
        href: "https://ge.ch/grandconseil/data/texte/PL10178.pdf",
      },
    ],
  },
  {
    id: "brevet-reglement-2003",
    sortDate: "2003-05-07",
    dateLabel: "7 mai 2003",
    year: "2003",
    kind: "administratif",
    title: "Règlement d’examen du brevet fédéral de policier",
    summary:
      "Le règlement d’examen est daté du 7 mai 2003. 2005 n’est pas la date de création du brevet.",
    detail: [
      "Le règlement concernant l’examen professionnel de policier/policière est daté du 7 mai 2003. La Cour de justice de Genève et le Tribunal administratif fédéral citent ce règlement. La Cour de justice écrit qu’il a été adopté par l’Institut suisse de police et par la commission paritaire de la police suisse.",
      "L’Institut suisse de police place l’instauration du brevet fédéral en 2003. L’année 2005 n’est pas la date de création du brevet.",
    ],
    sources: [
      {
        label: "ATA/48/2017, Cour de justice de Genève",
        href: "https://entscheidsuche.ch/docs/GE_Gerichte/GE_CJ_013_A-66-2016_2017-01-24.html",
      },
    ],
  },
  {
    id: "brevet-premiers-examens",
    sortDate: "2003-12-01",
    dateLabel: "Décembre 2003",
    year: "2003",
    kind: "administratif",
    title: "Premiers examens du brevet fédéral",
    summary: "Les premiers examens ont eu lieu en décembre 2003.",
    detail: [
      "Les premiers examens du brevet fédéral de policier ont eu lieu en décembre 2003. Une dépêche et Le Temps indiquent que 26 aspirants ont alors passé l’examen.",
    ],
  },
  {
    id: "brevet-premiers-titres",
    sortDate: "2004-01-01",
    dateLabel: "2004",
    year: "2004",
    kind: "administratif",
    title: "Premiers brevets fédéraux",
    summary: "Les premiers brevets fédéraux ont été délivrés en 2004.",
    detail: [
      "L’Institut suisse de police écrit que 26 aspirants de la police de la Ville de Berne ont reçu les tout premiers brevets fédéraux en 2004.",
    ],
  },
  {
    id: "brevet-geneve-cantonale-2005",
    sortDate: "2005-01-01",
    dateLabel: "2005",
    year: "2005",
    kind: "administratif",
    title: "Mise en place du brevet pour la police cantonale genevoise",
    summary:
      "À Genève, le brevet est mis en place en 2005 pour la police cantonale. Ce n’est pas la date de création fédérale.",
    detail: [
      "Un rapport de 2012 écrit qu’à Genève le brevet fédéral a été mis en place en 2005, et que la formation de base associée était organisée par le centre de formation de la police. Cette phrase vise la police cantonale. Elle ne date pas la création fédérale du brevet, qui relève de 2003.",
      "Le 20 septembre 2005, un rapport du Conseil d’État date au 1er janvier 2005 l’introduction du brevet fédéral pour la police judiciaire, la gendarmerie et la police de la sécurité internationale.",
    ],
    sources: [
      {
        label: "Rapport M 1588-A du Conseil d’État",
        href: "https://ge.ch/grandconseil/data/texte/M01588A.pdf",
      },
    ],
  },
  {
    id: "vaud-examens-novembre-2005",
    sortDate: "2005-11-01",
    dateLabel: "Novembre 2005",
    year: "2005",
    kind: "administratif",
    title: "Les polices municipales vaudoises passent l’examen",
    summary:
      "En novembre 2005, la volée 2004 de l’École des polices municipales vaudoises passe ses examens à Lausanne.",
    detail: [
      "L’Institut suisse de police écrit qu’en novembre 2005 la volée 2004 de l’École des polices municipales vaudoises a passé ses examens à Lausanne, dernière session avant que l’école ne rejoigne l’Académie en 2006.",
      "Ce fait montre que des polices municipales hors Genève ont présenté l’examen. Il ne décrit pas une décision genevoise.",
    ],
    sources: [
      {
        label: "ISP, rétrospective romande, 22 septembre 2020",
        href: "https://www.institut-police.ch/fr/actualites/breve-retrospective-des-seize-annees-du-brevet-federal-en-suisse-romande-n373",
      },
    ],
  },
  {
    id: "fin-periode-transitoire",
    sortDate: "2005-12-31",
    dateLabel: "31 décembre 2005",
    year: "2005",
    kind: "administratif",
    title: "Fin de la période transitoire",
    summary:
      "La période transitoire pour une école de police réussie sans examen prend fin le 31 décembre 2005.",
    detail: [
      "Le Tribunal administratif fédéral cite les dispositions transitoires du règlement d’examen : les personnes qui, depuis l’entrée en vigueur du règlement du 7 mai 2003 et jusqu’au 31 décembre 2005, avaient suivi et réussi une école de police sans avoir pu passer l’examen, obtenaient le droit de porter le titre.",
    ],
    sources: [
      {
        label: "Arrêt du Tribunal administratif fédéral B-2051/2022",
        href: "https://jurispub.admin.ch/publiws/download?decisionId=4b68d34c-eb97-4810-9892-b8649177aac2",
      },
    ],
  },
  {
    id: "pl-10178-2007",
    sortDate: "2007-11-28",
    dateLabel: "28 novembre 2007",
    year: "2007",
    kind: "legislatif",
    title: "Le Conseil d’État : les agents municipaux ne sont pas des policiers",
    summary:
      "Dépôt du PL 10178. Le Conseil d’État écrit que les agents municipaux ne doivent pas être assimilés à des policiers.",
    detail: [
      "Le 28 novembre 2007, le Conseil d’État a déposé le PL 10178. L’exposé des motifs indique que le Conseil d’État est opposé à l’appellation « police municipale » et que les agents de sécurité municipaux, qui ne disposent pas d’armes à feu, ne doivent pas pouvoir être assimilés à des policiers qu’ils ne sont pas.",
      "Le texte ne parle pas du brevet. Il porte sur le statut et l’appellation.",
    ],
    sources: [
      {
        label: "PL 10178",
        href: "https://ge.ch/grandconseil/data/texte/PL10178.pdf",
      },
    ],
  },
  {
    id: "duport-2008",
    sortDate: "2008-06-05",
    dateLabel: "5 juin 2008",
    year: "2008",
    kind: "audition",
    title: "Bernard Duport : le titre de policier est protégé par le brevet",
    summary:
      "En commission, le secrétaire adjoint indique que les agents ne pourront pas porter le titre de policier, protégé par le brevet fédéral.",
    detail: [
      "Le 5 juin 2008, lors des travaux de commission sur le PL 10178, Bernard Duport, secrétaire adjoint, a dit que les agents ne pourront pas porter le titre de « Policier », qui est protégé par le brevet fédéral.",
      "Le compte rendu figure dans le rapport PL 10178-A.",
    ],
    sources: [
      {
        label: "Rapport PL 10178-A",
        href: "https://ge.ch/grandconseil/data/texte/PL10178A.pdf",
      },
    ],
  },
  {
    id: "pl-11333-depot",
    sortDate: "2013-12-09",
    dateLabel: "9 décembre 2013",
    year: "2013",
    kind: "legislatif",
    title: "Dépôt du PL 11333 sur le brevet fédéral",
    summary:
      "Le projet « Pour une police municipale titulaire du brevet fédéral de policier » est déposé.",
    detail: [
      "Le PL 11333, « Pour une police municipale titulaire du brevet fédéral de policier », a été déposé le 9 décembre 2013, selon le rapport de commission. Il demandait que la formation de base des agents de la police municipale soit sanctionnée par le brevet fédéral.",
    ],
    sources: [
      {
        label: "PL 11333",
        href: "https://ge.ch/grandconseil/data/texte/PL11333.pdf",
      },
    ],
  },
  {
    id: "bonfanti-2015",
    sortDate: "2015-05-21",
    dateLabel: "21 mai 2015",
    year: "2015",
    kind: "audition",
    title: "Audition de Monica Bonfanti sur le PL 11333",
    summary:
      "Audition devant la commission judiciaire et de la police. Le rapport de septembre 2015 en donne une restitution, pas une transcription mot à mot.",
    detail: [
      "Le 21 mai 2015, la commission judiciaire et de la police a auditionné Monica Bonfanti, alors cheffe de la Police genevoise et membre du comité directeur de l’Institut suisse de police, dans l’étude du PL 11333.",
      "Le compte rendu figure dans le rapport PL 11333-A, déposé le 1er septembre 2015. Ce rapport restitue l’audition. Il n’en donne pas une transcription mot à mot.",
      "Selon cette restitution, elle a notamment indiqué que les agents de la police municipale ne pouvaient prétendre au brevet fédéral sans refaire l’ensemble de la formation, et que la Commission paritaire décidait si la formation d’agent de police municipale permettait l’octroi du brevet.",
    ],
    sources: [
      {
        label: "Rapport PL 11333-A",
        href: "https://ge.ch/grandconseil/data/texte/PL11333A.pdf",
      },
    ],
  },
  {
    id: "commission-paritaire-2022",
    sortDate: "2022-01-31",
    dateLabel: "31 janvier 2022",
    year: "2022",
    kind: "administratif",
    title: "La Commission paritaire rejette l’accès des agents genevois",
    summary:
      "Rejet d’une demande de 2020 tendant à ce que les agents municipaux genevois puissent obtenir le brevet.",
    detail: [
      "Une demande du 26 novembre 2020 tendait à ce que les agents des polices municipales genevoises puissent obtenir le brevet. La Commission paritaire des polices suisses l’a rejetée le 31 janvier 2022, en traitant le dossier comme celui d’assistants de sécurité publique de niveau 4.",
      "Le Tribunal administratif fédéral rapporte cette décision dans l’arrêt B-2051/2022 du 29 août 2024.",
    ],
    sources: [
      {
        label: "Arrêt du Tribunal administratif fédéral B-2051/2022",
        href: "https://jurispub.admin.ch/publiws/download?decisionId=4b68d34c-eb97-4810-9892-b8649177aac2",
      },
    ],
  },
  {
    id: "pl-11333-rejet",
    sortDate: "2023-10-13",
    dateLabel: "13 octobre 2023",
    year: "2023",
    kind: "legislatif",
    title: "Le Grand Conseil rejette le PL 11333",
    summary:
      "Rejet en troisième débat, par 71 non, 22 oui et 2 abstentions.",
    detail: [
      "Le 13 octobre 2023, le Grand Conseil a rejeté le PL 11333 en troisième débat, par 71 non, 22 oui et 2 abstentions. Le projet demandait que la formation de base des agents de la police municipale soit sanctionnée par le brevet fédéral.",
      "Le même jour, le Grand Conseil a aussi rejeté d’autres projets liés à la police municipale, dont le PL 12180 sur l’armement, le gyrophare bleu et la sirène. Ces votes sont distincts.",
    ],
    sources: [
      {
        label: "Mémorial du 13 octobre 2023",
        href: "https://ge.ch/grandconseil/m/memorial/seances/030105/28/24/",
      },
    ],
  },
  {
    id: "taf-2024",
    sortDate: "2024-08-29",
    dateLabel: "29 août 2024",
    year: "2024",
    kind: "administratif",
    title: "Le Tribunal administratif fédéral renvoie l’affaire",
    summary:
      "L’arrêt B-2051/2022 renvoie la cause. Il n’accorde pas le brevet.",
    detail: [
      "Le 29 août 2024, le Tribunal administratif fédéral a annulé l’irrecevabilité prononcée par le SEFRI et renvoyé la cause, parce que la demande portait sur le brevet et non sur le certificat d’assistant de sécurité publique.",
      "L’arrêt n’accorde pas le brevet aux agents municipaux genevois et ne tranche pas leur droit à ce titre.",
    ],
    sources: [
      {
        label: "Arrêt B-2051/2022",
        href: "https://jurispub.admin.ch/publiws/download?decisionId=4b68d34c-eb97-4810-9892-b8649177aac2",
      },
    ],
  },
  {
    id: "pl-13613-13616",
    sortDate: "2025-04-10",
    dateLabel: "10 avril 2025",
    year: "2025",
    kind: "legislatif",
    title: "Renvoi des PL 13613 et 13616 en commission",
    summary:
      "Feux bleus (PL 13613) et sécurité de proximité communale (PL 13616) : renvoyés à la commission judiciaire et de la police.",
    detail: [
      "Le PL 13613, déposé le 26 mars 2025, propose d’équiper les véhicules de service des agents de la police municipale de feux bleus et d’avertisseurs à deux sons alternés. Le 10 avril 2025, le Grand Conseil l’a renvoyé à la commission judiciaire et de la police.",
      "Le PL 13616, déposé le 3 avril 2025, propose que la sécurité de proximité soit du ressort des communes. Il a été renvoyé à la même commission le 10 avril 2025.",
      "Au 19 décembre 2026, les deux projets sont toujours en commission. Aucun rapport n’est publié. Ils ne sont pas adoptés.",
    ],
    sources: [
      {
        label: "PL 13613",
        href: "https://ge.ch/grandconseil/data/texte/PL13613.pdf",
      },
      {
        label: "PL 13616",
        href: "https://ge.ch/grandconseil/data/texte/PL13616.pdf",
      },
    ],
  },
  {
    id: "m-3148-audition",
    sortDate: "2025-08-28",
    dateLabel: "28 août 2025",
    year: "2025",
    kind: "syndical",
    title: "M 3148 : audition du SPMG demandée, pas encore tenue",
    summary:
      "La motion est renvoyée en commission. Au 19 décembre 2026, l’audition demandée par le SPMG n’a pas encore eu lieu.",
    detail: [
      "La motion M 3148, déposée le 12 août 2025, invite notamment le Conseil d’État à planifier la délégation des missions de proximité aux polices municipales en redéfinissant le rôle de la police de proximité cantonale. Le 28 août 2025, le Grand Conseil l’a renvoyée à la commission judiciaire et de la police.",
      "Le syndicat SPMG a demandé à être auditionné sur cette motion. Au 19 décembre 2026, cette audition n’a pas encore eu lieu. Ce suivi syndical n’apparaît pas dans les sources parlementaires publiques consultées. La motion est toujours en commission. Aucun rapport n’est publié.",
    ],
    sources: [
      {
        label: "M 3148",
        href: "https://ge.ch/grandconseil/data/texte/M03148.pdf",
      },
    ],
  },
  {
    id: "p-2259-depot",
    sortDate: "2025-08-28",
    dateLabel: "28 août 2025",
    year: "2025",
    kind: "syndical",
    title: "Le SPMG dépose la pétition P 2259",
    summary:
      "Pétition pour une police municipale reconnue et équipée de moyens de défense adéquats.",
    detail: [
      "Le 28 août 2025, le Syndicat des polices municipales genevoises a déposé la pétition P 2259. Elle demande de revoir la LAPM et le RAPM et de donner aux agents les compétences utiles à leur mission de proximité, le brevet fédéral, des moyens de défense adéquats et des véhicules prioritaires.",
      "La pétition a ensuite été renvoyée à la commission des pétitions le 29 août 2025. Elle ne modifie pas le droit à elle seule.",
    ],
    sources: [
      {
        label: "P 2259",
        href: "https://ge.ch/grandconseil/data/texte/P02259.pdf",
      },
    ],
  },
  {
    id: "pl-13774",
    sortDate: "2026-03-19",
    dateLabel: "19 mars 2026",
    year: "2026",
    kind: "legislatif",
    title: "Renvoi du PL 13774 en commission",
    summary:
      "Projet d’unification de l’organisation policière, avec intégration possible des polices municipales.",
    detail: [
      "Le PL 13774, déposé le 3 mars 2026, prévoit que les corps de police municipale peuvent être intégrés progressivement dans la police cantonale. Pour les agents intégrés, il prévoit une formation complémentaire permettant l’obtention du brevet fédéral. Il ne crée pas un brevet pour les agents qui resteraient communaux.",
      "Le 19 mars 2026, le projet a été renvoyé sans débat à la commission judiciaire et de la police. Au 19 décembre 2026, il est toujours en commission. Aucun rapport n’est publié.",
    ],
    sources: [
      {
        label: "PL 13774",
        href: "https://ge.ch/grandconseil/data/texte/PL13774.pdf",
      },
    ],
  },
  {
    id: "p-2259-bureau",
    sortDate: "2026-09-04",
    dateLabel: "4 septembre 2026",
    year: "2026",
    kind: "syndical",
    title: "P 2259 déposée sur le bureau du Grand Conseil",
    summary:
      "Dépôt sur le bureau à titre de renseignement, par 70 oui, 8 non et 1 abstention. La pétition ne modifie pas la loi.",
    detail: [
      "Le 4 septembre 2026, le Grand Conseil a adopté le dépôt de la pétition P 2259 sur le bureau à titre de renseignement, par 70 oui, 8 non et 1 abstention. La pétition du SPMG ne modifie pas le droit.",
    ],
    sources: [
      {
        label: "Mémorial du 4 septembre 2026",
        href: "https://ge.ch/grandconseil/memorial/seances/030404/20/41/",
      },
    ],
  },
  {
    id: "pl-13883",
    sortDate: "2026-10-01",
    dateLabel: "1er octobre 2026",
    year: "2026",
    kind: "legislatif",
    title: "Renvoi du PL 13883 en commission",
    summary:
      "Projet du Conseil d’État sur la vidéosurveillance des locaux de police municipale.",
    detail: [
      "Le PL 13883, projet du Conseil d’État déposé le 16 septembre 2026, introduit un article sur la vidéosurveillance des postes et bureaux de police municipale. Il ne porte ni sur les compétences de proximité, ni sur le brevet, ni sur les feux bleus.",
      "Le 1er octobre 2026, il a été renvoyé sans débat à la commission judiciaire et de la police. Au 19 décembre 2026, il est toujours en commission. C’est le seul projet du Conseil d’État en cours qui modifie la LAPM parmi ceux identifiés.",
    ],
    sources: [
      {
        label: "PL 13883",
        href: "https://ge.ch/grandconseil/data/texte/PL13883.pdf",
      },
    ],
  },
  {
    id: "pl-13928",
    sortDate: "2026-12-15",
    dateLabel: "15 décembre 2026",
    year: "2026",
    kind: "legislatif",
    title: "Dépôt du PL 13928 sur la formation de la police cantonale",
    summary:
      "Projet sur un socle commun et le brevet fédéral pour la police cantonale. Il ne vise pas les agents municipaux.",
    detail: [
      "Le PL 13928, dont le texte indique un dépôt le 15 décembre 2026, vise la formation des gendarmes et des inspecteurs de la police judiciaire, avec un tronc commun menant au brevet fédéral. Il ne modifie ni la LAPM ni la formation des agents de la police municipale.",
      "Au 19 décembre 2026, il figure parmi les objets en suspens de la commission judiciaire et de la police.",
    ],
    sources: [
      {
        label: "PL 13928",
        href: "https://ge.ch/grandconseil/data/texte/PL13928.pdf",
      },
    ],
  },
  {
    id: "etat-19-decembre-2026",
    sortDate: "2026-12-19",
    dateLabel: "19 décembre 2026",
    year: "2026",
    kind: "legislatif",
    title: "Projets en cours au 19 décembre 2026",
    summary:
      "PL 13613, 13616, 13774, 13883 et 13928 sont en commission. Aucun n’est adopté.",
    detail: [
      "Au 19 décembre 2026, la page de la commission judiciaire et de la police recense parmi les objets en suspens : PL 13613, PL 13616, PL 13774, PL 13883, PL 13928 et M 3148.",
      "Aucun de ces projets n’est adopté. Aucun projet pendant n’impose le brevet fédéral aux agents municipaux dans leur statut actuel. Le PL 13774 ne prévoit une formation au brevet que pour des agents intégrés à la police cantonale. Le PL 13928 vise la police cantonale.",
    ],
    sources: [
      {
        label: "Commission judiciaire et de la police",
        href: "https://ge.ch/grandconseil/gc/commission/18/",
      },
    ],
  },
];

export function kindLabel(kind: ParcoursKind): string {
  return PARCOURS_KINDS.find((item) => item.id === kind)?.label ?? kind;
}
