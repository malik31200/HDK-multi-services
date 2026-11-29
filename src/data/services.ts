import { type Photo, sitePhotos } from "./projects";

export type Service = {
  title: string;
  /** Nom court, utilisé dans les menus et le formulaire. */
  shortTitle: string;
  /** Une ligne, pour les cartes et listes de l'accueil. */
  summary: string;
  /** Une à deux phrases, pour la page Services. */
  description: string;
  /** Page dédiée, pour les trois pièces principales. */
  href?: string;
  /** Photo de la carte d'accueil, et photo de la page dédiée. */
  photo?: Photo;
  pagePhoto?: Photo;
};

export const services: Service[] = [
  {
    title: "Rénovation de salle de bain",
    shortTitle: "Salle de bain",
    summary: "Douche, meubles, finitions.",
    description:
      "Travaux de rénovation de salle de bain pensés selon la pièce et les besoins du projet.",
    href: "/services/renovation-salle-de-bain/",
    photo: sitePhotos.bathroom,
    pagePhoto: sitePhotos.bathroomPage,
  },
  {
    title: "Rénovation de cuisine",
    shortTitle: "Cuisine",
    summary: "Agencement, pose, finitions.",
    description:
      "Une cuisine repensée à partir des usages et des travaux à réaliser.",
    href: "/services/renovation-cuisine/",
    photo: sitePhotos.kitchen,
    pagePhoto: sitePhotos.kitchenPage,
  },
  {
    title: "Rénovation de séjour",
    shortTitle: "Séjour",
    summary: "Sols, murs et peinture.",
    description:
      "Sols, murs et peinture pour faire évoluer votre pièce de vie.",
    href: "/services/renovation-sejour/",
    photo: sitePhotos.livingRoom,
    pagePhoto: sitePhotos.livingRoomPage,
  },
  {
    title: "Peinture",
    shortTitle: "Peinture",
    summary: "Murs, plafonds, boiseries.",
    description: "Travaux de peinture intérieure : murs, plafonds et boiseries.",
  },
  {
    title: "Placo",
    shortTitle: "Placo",
    summary: "Cloisons, doublages, faux plafonds.",
    description:
      "Pose ou modification de cloisons, doublages et faux plafonds en placo.",
  },
  {
    title: "Plomberie",
    shortTitle: "Plomberie",
    summary: "Raccordements et équipements.",
    description: "Travaux de plomberie intérieure : raccordements et équipements.",
  },
  {
    title: "Parquet",
    shortTitle: "Parquet",
    summary: "Pose et finitions.",
    description: "Pose ou remplacement de parquet, et finitions.",
  },
  {
    title: "Montage de meubles",
    shortTitle: "Montage de meubles",
    summary: "Assemblage et installation.",
    description: "Assemblage et installation de meubles pour votre intérieur.",
  },
];

export const featuredServices = services.filter((service) => service.href);
export const otherServices = services.filter((service) => !service.href);

/** Choix du champ « Type de travaux ». Doit rester aligné avec functions/api/contact.ts. */
export const workTypes = [
  ...services.map((service) => service.shortTitle),
  "Autre",
] as const;
