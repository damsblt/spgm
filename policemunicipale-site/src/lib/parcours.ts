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
    id: "udam-1922",
    sortDate: "1922-01-01",
    dateLabel: "1922",
    year: "1922",
    kind: "syndical",
    title: "Le site du syndicat date de 1922 l’Union des agents municipaux",
    summary:
      "Le site du SPMG place de 1922 à 2000 l’Union des agents municipaux de la Ville de Genève. Le site ne donne pas de jour.",
    detail: [
      "Le site du Syndicat des polices municipales genevoises écrit : « 1922 à 2000 : Union des Agents Municipaux de la Ville de Genève (UDAM) ». Il ne donne pas de jour.",
      "Le même site date ensuite le Syndicat des agents de sécurité municipale de 2000 à 2007, le Syndicat de la police municipale de la Ville de Genève de 2007 à 2013, et le Syndicat des polices municipales genevoises depuis 2013. Il date de 1964 l’adhésion à la Fédération suisse des fonctionnaires de police.",
      "En 1998, un rapport du Conseil municipal de la Ville de Genève nomme encore l’UDAM et la présente comme la section genevoise de cette fédération.",
    ],
    sources: [
      {
        label: "Site du SPMG, historique",
        href: "https://policemunicipale.ch/",
      },
      {
        label: "Mémorial du Conseil municipal, 19 mai 1999",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/sessions/1999-05-18/memorial/memorial-seance-CM-geneve-156-55.pdf",
      },
    ],
  },
  {
    id: "pl-7661-depot",
    sortDate: "1997-06-19",
    dateLabel: "19 juin 1997",
    year: "1997",
    kind: "legislatif",
    title: "Le Conseil d’État dépose le projet qui retire le titre de police",
    summary:
      "Le PL 7661 retire le titre « Police municipale » et la notion de « policier », au profit de l’appellation d’agents de sécurité municipaux.",
    detail: [
      "Le 19 juin 1997, le Conseil d’État a déposé le projet de loi 7661. Ce projet modifie la loi sur la police pour définir la fonction des agents communaux par rapport au corps de police. L’exposé des motifs indique qu’il convenait d’ancrer dans la loi une définition précise de cette fonction, moyennant l’abandon du titre « Police municipale » ou de toute autre référence à la notion de « policier », au profit de l’appellation d’agents de sécurité municipaux.",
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
    id: "udam-1998",
    sortDate: "1998-11-20",
    dateLabel: "20 novembre 1998",
    year: "1998",
    kind: "audition",
    title: "Le Conseil municipal entend l’Union des agents municipaux",
    summary:
      "Une commission de la Ville de Genève auditionne l’UDAM sur les compétences des agents de ville et le projet ASM 2000.",
    detail: [
      "Le 20 novembre 1998, la commission ad hoc pour l’examen des réformes en Ville a auditionné MM. Saudan et Frieden, représentants de l’Union des agents municipaux de la Ville de Genève. Le compte rendu figure dans le Mémorial du Conseil municipal du 19 mai 1999.",
      "Selon ce compte rendu, l’UDAM regroupait la majeure partie des agents de ville et constituait la section genevoise de la Fédération suisse des fonctionnaires de police. Les représentants se sont prononcés sur le projet ASM 2000 et sur une extension des compétences, notamment en matière de stationnement. Cette audition n’est pas une audition du SPMG, dont le nom date de 2013 selon le site du syndicat.",
    ],
    sources: [
      {
        label: "Mémorial du Conseil municipal, 19 mai 1999",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/sessions/1999-05-18/memorial/memorial-seance-CM-geneve-156-55.pdf",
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
      "La loi issue du PL 7661, adoptée le 5 novembre 1998, abandonne le titre de police municipale et place les agents sous l’appellation d’agents de sécurité municipaux.",
    detail: [
      "La loi 7661 est entrée en vigueur le 1er juin 1999. Elle fait suite au projet déposé par le Conseil d’État le 19 juin 1997. Le Grand Conseil l’avait adoptée le 5 novembre 1998. Elle modifie le statut et l’appellation des agents communaux.",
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
      "Le PL 10178 fixe le statut, les missions et la collaboration des agents de sécurité municipaux. Le Conseil d’État écrit qu’ils ne doivent pas être assimilés à des policiers.",
    detail: [
      "Le 28 novembre 2007, le Conseil d’État a déposé le PL 10178. Ce projet de loi porte sur les agents de sécurité municipaux, les contrôleurs municipaux du stationnement et les gardes auxiliaires des communes. Il vise à modifier, clarifier et valoriser leurs missions, et à aménager une collaboration avec la police cantonale.",
      "L’exposé des motifs indique que le Conseil d’État est opposé à l’appellation « police municipale » et que les agents de sécurité municipaux, qui ne disposent pas d’armes à feu, ne doivent pas pouvoir être assimilés à des policiers qu’ils ne sont pas. Le texte ne parle pas du brevet. Il porte sur le statut et l’appellation.",
    ],
    sources: [
      {
        label: "PL 10178",
        href: "https://ge.ch/grandconseil/data/texte/PL10178.pdf",
      },
    ],
  },
  {
    id: "audition-asm-2008",
    sortDate: "2008-03-06",
    dateLabel: "6 mars 2008",
    year: "2008",
    kind: "audition",
    title: "La commission entend les agents de la Ville et des communes",
    summary:
      "Sur le PL 10178, la commission judiciaire et de la police auditionne le syndicat des agents de la Ville et l’association des agents des communes.",
    detail: [
      "Le 6 mars 2008, la commission judiciaire et de la police a auditionné Alain Nicolet, président de l’Association des agents de sécurité municipaux des communes genevoises, et Emmanuel Droz, secrétaire du syndicat des agents de sécurité municipaux de la Ville. Le compte rendu figure dans le rapport PL 10178-A.",
      "Le PL 10178 portait sur le statut et les missions des agents de sécurité municipaux. Cette audition précède le nom SPMG. Le rapport présente l’association des communes comme membre de la Fédération suisse des fonctionnaires de police, et le secrétaire du syndicat de la Ville comme affilié à la même fédération.",
    ],
    sources: [
      {
        label: "Rapport PL 10178-A",
        href: "https://ge.ch/grandconseil/data/texte/PL10178A.pdf",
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
      "Le compte rendu figure dans le rapport PL 10178-A. Cette intervention n’est pas une audition du syndicat.",
    ],
    sources: [
      {
        label: "Rapport PL 10178-A",
        href: "https://ge.ch/grandconseil/data/texte/PL10178A.pdf",
      },
    ],
  },
  {
    id: "pl-10920-depot",
    sortDate: "2012-02-06",
    dateLabel: "6 février 2012",
    year: "2012",
    kind: "legislatif",
    title: "Dépôt du PL 10920 sur l’armement des agents",
    summary:
      "Le PL 10920 propose d’armer les agents de la police municipale et de permettre à la centrale cantonale de les réquisitionner pour certaines interventions.",
    detail: [
      "Le PL 10920, « La sécurité : l’affaire de tous ! », a été déposé le 6 février 2012. Il modifie la loi sur les agents de la police municipale pour que ces agents soient armés, aux frais des communes, et pour organiser leur formation. Il prévoit aussi que la centrale d’engagement de la police cantonale réquisitionne leurs patrouilles pour des interventions sur leurs communes gérées par le numéro d’urgence 117.",
      "Le projet a ensuite été examiné avec d’autres textes sur la police municipale. Il a été rejeté le 13 octobre 2023.",
    ],
    sources: [
      {
        label: "PL 10920",
        href: "https://ge.ch/grandconseil/data/texte/PL10920.pdf",
      },
    ],
  },
  {
    id: "pl-11032-depot",
    sortDate: "2012-09-25",
    dateLabel: "25 septembre 2012",
    year: "2012",
    kind: "legislatif",
    title: "Dépôt du PL 11032 sur la suppression de la police municipale",
    summary:
      "Le PL 11032 propose que les communes délèguent au canton les tâches de sécurité et que les agents municipaux soient en principe réincorporés dans la police cantonale.",
    detail: [
      "Le PL 11032, « Suppression de la police municipale », a été déposé le 25 septembre 2012. Il propose de modifier la loi pour que les communes délèguent au canton les tâches de sécurité sur le territoire municipal, avec une participation financière des communes. Les agents de la police municipale seraient en principe réincorporés dans la police cantonale, après une formation complémentaire.",
      "Le projet a été rejeté le 13 octobre 2023.",
    ],
    sources: [
      {
        label: "PL 11032",
        href: "https://ge.ch/grandconseil/data/texte/PL11032.pdf",
      },
    ],
  },
  {
    id: "pl-11129-depot",
    sortDate: "2013-02-26",
    dateLabel: "26 février 2013",
    year: "2013",
    kind: "legislatif",
    title: "Dépôt du PL 11129 sur le port de l’uniforme",
    summary:
      "Le PL 11129 propose que les agents travaillent en principe en uniforme, tout en pouvant intervenir en civil et se légitimer par leur carte de police.",
    detail: [
      "Le PL 11129, « Port non systématique de l’uniforme », a été déposé le 26 février 2013. Il modifie la loi pour que les agents de la police municipale travaillent en principe en uniforme, et pour qu’en civil ils se légitiment au moyen de leur carte de police lors de leurs interventions officielles, sauf circonstances exceptionnelles.",
      "Le projet a été rejeté le 13 octobre 2023.",
    ],
    sources: [
      {
        label: "PL 11129",
        href: "https://ge.ch/grandconseil/data/texte/PL11129.pdf",
      },
    ],
  },
  {
    id: "spmg-2013",
    sortDate: "2013-10-01",
    dateLabel: "1er octobre 2013",
    year: "2013",
    kind: "syndical",
    title: "Le syndicat de la Ville devient le SPMG",
    summary:
      "Selon le site du syndicat, le Syndicat de la police municipale de la Ville modifie ses statuts et devient le Syndicat des polices municipales genevoises.",
    detail: [
      "Le site du SPMG écrit que, le 1er octobre 2013, le syndicat de la Police municipale de la Ville de Genève a modifié son statut et est devenu le Syndicat des polices municipales genevoises, afin de répondre aux attentes des agents des communes du canton.",
      "Le rapport PL 11333-A, pour l’audition du 20 novembre 2014, nomme déjà le Syndicat des polices municipales genevoises et l’Union des polices municipales genevoises comme deux organisations distinctes.",
    ],
    sources: [
      {
        label: "Site du SPMG, historique",
        href: "https://policemunicipale.ch/",
      },
      {
        label: "Rapport PL 11333-A",
        href: "https://ge.ch/grandconseil/data/texte/PL11333A.pdf",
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
      "Le PL 11333 demande que la formation de base des agents de la police municipale soit sanctionnée par le brevet fédéral de policier.",
    detail: [
      "Le PL 11333, « Pour une police municipale titulaire du brevet fédéral de policier », a été déposé le 9 décembre 2013, selon le rapport de commission. Il modifie la loi sur les agents de la police municipale. Il demandait que la formation de base de ces agents soit sanctionnée par le brevet fédéral.",
    ],
    sources: [
      {
        label: "PL 11333",
        href: "https://ge.ch/grandconseil/data/texte/PL11333.pdf",
      },
    ],
  },
  {
    id: "audition-spmg-2014",
    sortDate: "2014-11-20",
    dateLabel: "20 novembre 2014",
    year: "2014",
    kind: "audition",
    title: "Le Grand Conseil entend le SPMG et l’UPMG",
    summary:
      "La commission judiciaire et de la police auditionne ensemble les deux syndicats sur le brevet fédéral et sur les autres projets relatifs à la police municipale.",
    detail: [
      "Le 20 novembre 2014, la commission judiciaire et de la police a auditionné conjointement Patrick Moynat et Sabina Ritter, pour l’Union des polices municipales genevoises, et Damien Menetrey et Emmanuel Droz, pour le Syndicat des polices municipales genevoises. Le compte rendu figure dans le rapport PL 11333-A.",
      "Selon cette restitution, les personnes auditionnées ont notamment indiqué que la priorité des syndicats était la reconnaissance des agents au moyen du brevet fédéral, et que le brevet permettrait une mobilité fédérale. Le rapport PL 10920-A précise que cette même audition a essentiellement porté sur le PL 11333, et que les représentants se sont aussi opposés à ce que la gouvernance de la police municipale devienne une compétence cantonale, à propos du PL 11032.",
      "Le rapport restitue l’audition. Il n’en donne pas une transcription mot à mot.",
    ],
    sources: [
      {
        label: "Rapport PL 11333-A",
        href: "https://ge.ch/grandconseil/data/texte/PL11333A.pdf",
      },
      {
        label: "Rapport PL 10920-A",
        href: "https://ge.ch/grandconseil/data/texte/PL10920A.pdf",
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
      "Le 21 mai 2015, la commission judiciaire et de la police a auditionné Monica Bonfanti, alors cheffe de la Police genevoise et membre du comité directeur de l’Institut suisse de police, dans l’étude du PL 11333. Ce projet demandait que la formation de base des agents municipaux soit sanctionnée par le brevet fédéral.",
      "Le compte rendu figure dans le rapport PL 11333-A, déposé le 1er septembre 2015. Ce rapport restitue l’audition. Il n’en donne pas une transcription mot à mot.",
      "Selon cette restitution, elle a notamment indiqué que les agents de la police municipale ne pouvaient prétendre au brevet fédéral sans refaire l’ensemble de la formation, et que la Commission paritaire décidait si la formation d’agent de police municipale permettait l’octroi du brevet. Cette audition n’est pas une audition du syndicat.",
    ],
    sources: [
      {
        label: "Rapport PL 11333-A",
        href: "https://ge.ch/grandconseil/data/texte/PL11333A.pdf",
      },
    ],
  },
  {
    id: "lettre-spmg-2016",
    sortDate: "2016-05-31",
    dateLabel: "31 mai 2016",
    year: "2016",
    kind: "syndical",
    title: "Le SPMG écrit au Grand Conseil sur le PL 11333",
    summary:
      "Une lettre ouverte du syndicat demande l’approbation du projet qui sanctionne la formation des agents municipaux par le brevet fédéral.",
    detail: [
      "Le 31 mai 2016, le Syndicat des polices municipales genevoises a adressé au Grand Conseil une lettre ouverte, enregistrée sous le numéro C 3565. Elle précise la position du syndicat sur le PL 11333, qui demandait que la formation de base des agents municipaux soit sanctionnée par le brevet fédéral de policier.",
      "La lettre indique que la police municipale avait alors une formation de sept mois, reconnue au niveau cantonal. Elle demande l’approbation du projet. Elle n’est pas une audition.",
    ],
    sources: [
      {
        label: "Courrier C 3565",
        href: "https://ge.ch/grandconseil/data/courriers/C03565.pdf",
      },
    ],
  },
  {
    id: "pl-12180-depot",
    sortDate: "2017-09-25",
    dateLabel: "25 septembre 2017",
    year: "2017",
    kind: "legislatif",
    title: "Dépôt du PL 12180 sur l’armement, le gyrophare et la sirène",
    summary:
      "Le PL 12180 propose d’armer les agents municipaux et d’équiper leurs véhicules d’un gyrophare bleu et d’une sirène identiques à ceux de la police cantonale.",
    detail: [
      "Le PL 12180, « L’angélisme coupable de Genève : assez ! », a été déposé le 25 septembre 2017. Il modifie la loi sur les agents de la police municipale : ces agents seraient armés, leurs véhicules de service seraient équipés d’un gyrophare bleu et d’une sirène identiques à ceux de la police cantonale, et le canton assurerait leur formation.",
      "Le projet a été rejeté le 13 octobre 2023.",
    ],
    sources: [
      {
        label: "PL 12180",
        href: "https://ge.ch/grandconseil/data/texte/PL12180.pdf",
      },
    ],
  },
  {
    id: "audition-spmg-2018",
    sortDate: "2018-03-08",
    dateLabel: "8 mars et 12 avril 2018",
    year: "2018",
    kind: "audition",
    title: "Nouvelle audition du SPMG et de l’UPMG",
    summary:
      "La commission judiciaire et de la police entend les deux syndicats sur le brevet, l’armement, l’uniforme et les autres projets encore en commission.",
    detail: [
      "Après le renvoi en commission, en octobre 2016, des projets sur la police municipale, les syndicats ont demandé une nouvelle audition. Le 21 décembre 2017, la commission judiciaire et de la police a accepté cette demande. L’audition a eu lieu les jeudis 8 mars et 12 avril 2018. Le rapport la présente comme une seule audition tenue sur deux séances.",
      "Le SPMG était représenté par Damien Menetrey et Lorena Meyer. L’UPMG était représentée par Cédric Wider et Micaël Chanez. L’audition portait sur le PL 11333, qui demandait le brevet fédéral, le PL 10920 et le PL 12180, qui portaient notamment sur l’armement, le PL 11032, qui proposait la suppression de la police municipale, et le PL 11129, qui portait sur le port de l’uniforme.",
      "Le compte rendu figure dans le rapport commun PL 11333-B. Il restitue l’audition. Il n’en donne pas une transcription mot à mot. Selon cette restitution, les syndicats ont notamment indiqué qu’un sondage de leurs membres avait donné 92 % d’avis favorables au brevet fédéral.",
    ],
    sources: [
      {
        label: "Rapport PL 11333-B",
        href: "https://ge.ch/grandconseil/data/texte/PL11333B.pdf",
      },
    ],
  },
  {
    id: "audition-spmg-2019-ville",
    sortDate: "2019-05-09",
    dateLabel: "9 mai 2019",
    year: "2019",
    kind: "audition",
    title: "Le Conseil municipal entend le SPMG",
    summary:
      "La commission de la sécurité de la Ville auditionne le président et le secrétaire du SPMG sur les motions M-1406 et M-1407, qui portent sur le métier, les moyens et le brevet.",
    detail: [
      "Les rapports M-1406 A et M-1407 A placent l’audition de Damien Menétrey, président du SPMG, et d’Hector Salvador, secrétaire, dans la séance du 9 mai 2019 de la commission de la sécurité, du domaine public, de l’information et de la communication. Les deux motions avaient été renvoyées à cette commission le 27 février 2019.",
      "La motion M-1406, « Sécurisons le métier d’agent de la police municipale », demandait notamment de débloquer une classe salariale et d’étudier les conséquences de faire passer le brevet fédéral aux agents. La motion M-1407, « Pour une adéquation des moyens des agent-e-s de la police municipale », portait sur les effectifs, le matériel, le mandat et la formation, et demandait un statut spécial pour l’accès au brevet sans port d’arme.",
      "Le Mémorial du Conseil municipal du 7 octobre 2024, en présentant le rapport M-1407 A, dit que le président du SPMG est venu le 12 septembre 2019. Les deux rapports de commission placent cette audition à la séance du 9 mai 2019, et relatent le 12 septembre 2019 l’audition de Guillaume Barazzone. Les deux dates diffèrent.",
    ],
    sources: [
      {
        label: "Rapport M-1406 A",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/objets/M-1406-176/rapports/M-1406%2520A.pdf",
      },
      {
        label: "Rapport M-1407 A",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/objets/M-1407-176/rapports/M-1407%2520A.pdf",
      },
      {
        label: "Mémorial du Conseil municipal, 7 octobre 2024",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/sessions/2024-10-01/memorial/memorial-seance-CM-geneve-182-20.pdf",
      },
    ],
  },
  {
    id: "reglement-2019",
    sortDate: "2019-11-01",
    dateLabel: "1er novembre 2019",
    year: "2019",
    kind: "administratif",
    title: "Un règlement d’examen est daté du 1er novembre 2019",
    summary:
      "Le plan de formation de l’Institut suisse de police cite un règlement d’examen du 1er novembre 2019. Ce plan ne prévoit pas de passerelle pour atteindre le brevet.",
    detail: [
      "Le plan de formation policière, document de l’organe responsable, porte la mention « Neuchâtel, le 14.06.2019 » et cite, parmi ses bases, le « Règlement concernant l’Examen professionnel de Policier / Policière du 1er novembre 2019 ».",
      "Dans ce plan, le mot « passerelles » désigne les voies ouvertes aux titulaires du brevet vers des carrières de spécialistes ou de cadres, notamment l’examen professionnel supérieur. Il ne désigne pas une voie permettant d’atteindre le brevet. Le plan ne nomme ni Genève ni les agents de la police municipale genevoise. La seule mention de Genève est le nom de Monica Bonfanti, police cantonale, parmi les auteurs.",
      "Le 24 mars 2020, l’Institut suisse de police a écrit que l’entrée en vigueur du nouveau règlement était reportée au 1er janvier 2021, et que le règlement du 18 juin 2012 restait valable jusqu’au 31 décembre 2020. Le règlement ensuite publié porte la date du 26 novembre 2020. Le SEFRI l’a approuvé le même jour. Il entre en vigueur le 1er janvier 2021, abroge le règlement du 18 juin 2012, prévoit le premier examen préliminaire en 2021 et le premier examen principal en 2022. Il admet à l’examen préliminaire les candidats qui ont notamment suivi une école de police reconnue et qui sont employés par la Confédération, un canton, une ville, une commune ou les Chemins de fer fédéraux. Il ne contient pas le mot « passerelle » et ne nomme pas les agents municipaux genevois. Genève n’y figure que comme police cantonale, parmi les signataires.",
    ],
    sources: [
      {
        label: "Plan de formation policière, ISP",
        href: "https://www.edupolice.ch/fr/Telechargements/ISP_Plan-de-formation_print.pdf",
      },
      {
        label: "ISP, 24 mars 2020",
        href: "https://www.institut-police.ch/fr/actualites/nouveau-reglement-dexamen-en-vigueur-seulement-des-le-1er-janvier-2021-n316",
      },
      {
        label: "Règlement d’examen en vigueur",
        href: "https://www.edupolice.ch/fr/Telechargements/Examens/R%C3%A8glement-concernant-l%27Examen-professionnel-de-Polici%C3%A8re_Policier.pdf",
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
    id: "fusion-2022",
    sortDate: "2022-12-31",
    dateLabel: "2022",
    year: "2022",
    kind: "syndical",
    title: "Le site du syndicat date de 2022 la fusion avec l’UPMG",
    summary:
      "Le site du SPMG écrit que l’UPMG et le SPMG fusionnent en 2022 pour unir leurs forces. Il ne donne ni le jour, ni la forme juridique de cette fusion.",
    detail: [
      "Le site du Syndicat des polices municipales genevoises écrit, sous l’année 2022 : « Le syndicat UPMG et le syndicat SPMG fusionnant afin d’unir leurs forces dans la lutte syndicale. » La phrase ne donne pas de jour. Elle ne dit pas si l’une des deux organisations a été dissoute, ni sous quel nom l’activité s’est poursuivie.",
    ],
    sources: [
      {
        label: "Site du SPMG, historique",
        href: "https://policemunicipale.ch/",
      },
    ],
  },
  {
    id: "recours-feu-bleu-2022",
    sortDate: "2022-12-08",
    dateLabel: "8 décembre 2022",
    year: "2022",
    kind: "syndical",
    title: "Un syndicat recourt pour obtenir une décision sur le feu bleu",
    summary:
      "Un syndicat d’agents des polices municipales genevoises demande une décision reconnaissant l’usage du feu bleu. Les juridictions déclarent le recours irrecevable.",
    detail: [
      "Le 8 décembre 2022, un syndicat a formé un recours pour déni de justice. Il demandait une décision reconnaissant aux agents de la police municipale l’usage du feu bleu. La Chambre administrative de la Cour de justice a déclaré ce recours irrecevable le 11 juillet 2023, dans l’arrêt ATA/752/2023. Elle a notamment retenu que l’usage du feu bleu relevait d’une question organisationnelle, non susceptible de contrôle judiciaire dans ce cadre.",
      "Le Tribunal fédéral a déclaré irrecevable le recours du syndicat le 24 janvier 2024, dans l’arrêt 2C_508/2023, faute de qualité pour agir suffisamment démontrée. Les deux arrêts publiés anonymisent le nom du syndicat. La Cour de justice le décrit comme constitué d’agents des polices municipales genevoises et comme une section de la Fédération suisse des fonctionnaires de police. Le syndicat était représenté par Me Romain Jordan.",
    ],
    sources: [
      {
        label: "ATA/752/2023, Cour de justice",
        href: "https://entscheidsuche.ch/docs/GE_Gerichte/GE_CJ_013_A-4177-2022_2023-07-11.pdf",
      },
      {
        label: "Arrêt du Tribunal fédéral 2C_508/2023",
        href: "https://search.bger.ch/ext/eurospider/live/fr/php/aza/http/index.php?lang=fr&type=show_document&highlight_docid=aza://24-01-2024-2C_508-2023",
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
      "Le PL 11333, qui demandait le brevet fédéral pour la formation des agents municipaux, est rejeté en troisième débat par 71 non, 22 oui et 2 abstentions.",
    detail: [
      "Le 13 octobre 2023, le Grand Conseil a rejeté le PL 11333 en troisième débat, par 71 non, 22 oui et 2 abstentions. Le projet demandait que la formation de base des agents de la police municipale soit sanctionnée par le brevet fédéral.",
      "Le même jour, le Grand Conseil a aussi rejeté d’autres projets. Le PL 10920 proposait d’armer les agents municipaux. Le PL 11032 proposait de supprimer la police municipale et de réincorporer les agents dans la police cantonale. Le PL 11129 proposait un port non systématique de l’uniforme. Le PL 12180 proposait l’armement, le gyrophare bleu et la sirène. Ces votes sont distincts.",
    ],
    sources: [
      {
        label: "Mémorial du 13 octobre 2023",
        href: "https://ge.ch/grandconseil/m/memorial/seances/030105/28/24/",
      },
      {
        label: "PL 10920",
        href: "https://ge.ch/grandconseil/data/texte/PL10920.pdf",
      },
      {
        label: "PL 11032",
        href: "https://ge.ch/grandconseil/data/texte/PL11032.pdf",
      },
      {
        label: "PL 11129",
        href: "https://ge.ch/grandconseil/data/texte/PL11129.pdf",
      },
      {
        label: "PL 12180",
        href: "https://ge.ch/grandconseil/data/texte/PL12180.pdf",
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
    id: "sefri-2026",
    sortDate: "2026-09-15",
    dateLabel: "15 septembre 2026",
    year: "2026",
    kind: "administratif",
    title: "Le SEFRI renvoie la cause à la Commission paritaire",
    summary:
      "Le recours du SPMG est admis. La décision de la CoPa du 31 janvier 2022 est annulée. La cause est renvoyée à la CoPa pour qu’elle se prononce. Le brevet n’est pas accordé.",
    detail: [
      "Le 15 septembre 2026, le Secrétariat d’État à la formation, à la recherche et à l’innovation a rendu une décision sur le recours du Syndicat des polices municipales genevoises. Le recours est admis. La décision de la Commission paritaire des polices suisses du 31 janvier 2022 est annulée.",
      "Le dispositif dit : « La cause est renvoyé à la CoPa pour qu’elle se prononce sur les demandes spécifiques du recourant, et qu’elle entre en discussion si nécessaire sur ces éléments. » La décision n’accorde pas le brevet fédéral. Elle ne fixe aucun délai à la CoPa pour se prononcer.",
      "La décision indique que la CoPa avait été invitée à se prononcer et avait refusé de prendre position. Une indemnité de 2 000 francs, TVA comprise, est mise à la charge de la CoPa et allouée au recourant. La décision peut faire l’objet d’un recours au Tribunal administratif fédéral dans les trente jours dès sa notification.",
    ],
    sources: [
      {
        label: "Décision du SEFRI, 15 septembre 2026",
        href: "/documents/decision-sefri-15-septembre-2026.pdf",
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
      "Le PL 13613 veut des feux bleus et des avertisseurs pour les véhicules des agents municipaux. Le PL 13616 veut confier la sécurité de proximité aux communes.",
    detail: [
      "Le PL 13613, « Feux bleus : donnons les moyens aux APM d’accomplir leurs missions ! », déposé le 26 mars 2025, propose d’équiper les véhicules de service des agents de la police municipale de feux bleus et d’avertisseurs à deux sons alternés. Le 10 avril 2025, le Grand Conseil l’a renvoyé à la commission judiciaire et de la police.",
      "Le PL 13616, « Renforcement de la sécurité de proximité », déposé le 3 avril 2025, propose que la sécurité de proximité soit du ressort des communes, le canton les soutenant. Il a été renvoyé à la même commission le 10 avril 2025.",
      "Au 20 décembre 2026, les deux projets sont toujours en commission. Aucun rapport n’est publié. Ils ne sont pas adoptés.",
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
      "La motion M 3148 invite notamment à déléguer des missions de proximité aux polices municipales. Au 20 décembre 2026, l’audition demandée par le SPMG n’a pas encore eu lieu.",
    detail: [
      "La motion M 3148, « Redonnons à la police les moyens de sa mission », déposée le 12 août 2025, invite le Conseil d’État à plusieurs mesures sur la police cantonale. L’une d’elles est de planifier la délégation des missions de proximité aux polices municipales, en redéfinissant le rôle de la police de proximité cantonale. Le 28 août 2025, le Grand Conseil l’a renvoyée à la commission judiciaire et de la police.",
      "Le syndicat SPMG a demandé à être auditionné sur cette motion. Au 20 décembre 2026, cette audition n’a pas encore eu lieu. La motion est toujours en commission. Aucun rapport n’est publié. Une demande d’audition n’est pas une audition tenue.",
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
      "La pétition P 2259 demande de revoir le droit de la police municipale et de donner aux agents le brevet fédéral, des moyens de défense et des véhicules prioritaires.",
    detail: [
      "Le 28 août 2025, le Syndicat des polices municipales genevoises a déposé la pétition P 2259, « pour une police municipale reconnue et équipée de moyens de défense adéquats ». Elle demande de revoir la loi et le règlement sur les agents de la police municipale, et de donner aux agents les compétences utiles à leur mission de proximité, le brevet fédéral, des moyens de défense adéquats et des véhicules prioritaires.",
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
    id: "audition-spmg-2025-ville",
    sortDate: "2025-09-08",
    dateLabel: "8 septembre 2025",
    year: "2025",
    kind: "audition",
    title: "Le Conseil municipal entend le SPMG sur la pétition P-546",
    summary:
      "La commission des pétitions de la Ville auditionne le SPMG sur la pétition qui demande une police municipale reconnue et équipée de moyens de défense.",
    detail: [
      "Le 8 septembre 2025, la commission des pétitions du Conseil municipal de la Ville de Genève a auditionné Damien Menétrey, Alexandre Follonier, Denis Wetzel et Damien Lechevallier, présentés comme membres du SPMG et pétitionnaires. L’objet était la pétition P-546 du 2 septembre 2025, « Pour une police municipale reconnue et équipée de moyens de défense adéquats ».",
      "Le rapport P-546 A, daté du 19 janvier 2026, restitue cette audition. Selon cette restitution, les pétitionnaires ont notamment demandé une équivalence au brevet fédéral par validation des acquis. Le rapport ne dit pas que cette demande a été acceptée. La pétition municipale est distincte de la pétition cantonale P 2259.",
    ],
    sources: [
      {
        label: "Rapport P-546 A",
        href: "https://www.geneve.ch/sites/default/files/filecm/CM/objets/P-546-183/rapports/P-546%2520A.pdf",
      },
    ],
  },
  {
    id: "audition-spmg-2026",
    sortDate: "2026-01-12",
    dateLabel: "Janvier 2026",
    year: "2026",
    kind: "audition",
    title: "La commission des pétitions entend les pétitionnaires du SPMG",
    summary:
      "Sur la pétition P 2259, la commission des pétitions du Grand Conseil auditionne le président et le vice-président du syndicat.",
    detail: [
      "Le rapport P 2259-A indique que la commission des pétitions a d’abord auditionné Damien Menetrey, président du syndicat des polices municipales, David Pastanella, vice-président, et Alexandre Follonier, pétitionnaires. Le corps du rapport titre ce compte rendu « Séance du 12 janvier 2026 ». L’introduction du même rapport indique que la commission a siégé les 19 janvier, 20 avril et 4 mai 2026. Les deux dates figurent dans le rapport.",
      "La pétition P 2259 demande notamment le brevet fédéral, des moyens de défense adéquats et des véhicules prioritaires. Selon la restitution, le président a notamment indiqué que le but de la pétition était de sensibiliser aux problèmes rencontrés par les polices municipales, et qu’un brevet fédéral était nécessaire pour garantir la mobilité des agents. Le rapport restitue l’audition. Il n’en donne pas une transcription mot à mot.",
    ],
    sources: [
      {
        label: "Rapport P 2259-A",
        href: "https://ge.ch/grandconseil/data/texte/P02259A.pdf",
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
      "Le PL 13774 propose une unification de l’organisation policière, avec une intégration possible des polices municipales dans la police cantonale.",
    detail: [
      "Le PL 13774, « Unification de l’organisation policière cantonale », déposé le 3 mars 2026, modifie la loi sur la police. Il prévoit que les corps de police municipale peuvent être intégrés progressivement dans la police cantonale. Pour les agents intégrés, il prévoit une formation complémentaire permettant l’obtention du brevet fédéral. Il ne crée pas un brevet pour les agents qui resteraient communaux.",
      "Le 19 mars 2026, le projet a été renvoyé sans débat à la commission judiciaire et de la police. Au 20 décembre 2026, il est toujours en commission. Aucun rapport n’est publié.",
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
      "La pétition P 2259, qui demande reconnaissance, brevet, moyens de défense et véhicules prioritaires, est déposée sur le bureau à titre de renseignement.",
    detail: [
      "Le 4 septembre 2026, le Grand Conseil a adopté le dépôt de la pétition P 2259 sur le bureau à titre de renseignement, par 70 oui, 8 non et 1 abstention. La pétition du SPMG demandait de revoir la loi et le règlement, et de donner aux agents les compétences utiles à leur mission, le brevet fédéral, des moyens de défense adéquats et des véhicules prioritaires. Ce dépôt ne modifie pas le droit.",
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
      "Le PL 13883 du Conseil d’État introduit la vidéosurveillance des postes et bureaux de police municipale.",
    detail: [
      "Le PL 13883, projet du Conseil d’État déposé le 16 septembre 2026, modifie la loi sur les agents de la police municipale. Il introduit un article sur la vidéosurveillance des postes et bureaux de police municipale. Il ne porte ni sur les compétences de proximité, ni sur le brevet, ni sur les feux bleus.",
      "Le 1er octobre 2026, il a été renvoyé sans débat à la commission judiciaire et de la police. Au 20 décembre 2026, il est toujours en commission. C’est le seul projet du Conseil d’État en cours qui modifie cette loi parmi ceux identifiés.",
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
      "Le PL 13928 prévoit un socle commun de formation et le brevet fédéral pour la police cantonale. Il ne vise pas les agents municipaux.",
    detail: [
      "Le PL 13928, « Pour une formation policière reposant sur un socle commun, complétée par des enseignements spécifiques dès la formation initiale », dont le texte indique un dépôt le 15 décembre 2026, modifie la loi sur la police. Il vise la formation des gendarmes et des inspecteurs de la police judiciaire, avec un tronc commun menant au brevet fédéral. Il ne modifie ni la loi sur les agents municipaux ni leur formation.",
      "Au 20 décembre 2026, il figure parmi les objets en suspens de la commission judiciaire et de la police.",
    ],
    sources: [
      {
        label: "PL 13928",
        href: "https://ge.ch/grandconseil/data/texte/PL13928.pdf",
      },
    ],
  },
  {
    id: "etat-20-decembre-2026",
    sortDate: "2026-12-20",
    dateLabel: "20 décembre 2026",
    year: "2026",
    kind: "legislatif",
    title: "Projets en cours au 20 décembre 2026",
    summary:
      "Les PL 13613, 13616, 13774, 13883 et 13928, ainsi que la motion M 3148, sont encore en commission. Aucun n’est adopté.",
    detail: [
      "Au 20 décembre 2026, la page de la commission judiciaire et de la police recense parmi les objets en suspens : PL 13613 sur les feux bleus des véhicules municipaux, PL 13616 sur la sécurité de proximité communale, PL 13774 sur l’unification policière, PL 13883 sur la vidéosurveillance des locaux municipaux, PL 13928 sur la formation de la police cantonale, et M 3148 sur les moyens de la police, dont la délégation de missions de proximité.",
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
