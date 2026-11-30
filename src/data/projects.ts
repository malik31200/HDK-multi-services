export type ProjectCategory =
  | "Salle de bain"
  | "Cuisine"
  | "Séjour"
  | "Peinture"
  | "Placo"
  | "Plomberie"
  | "Parquet"
  | "Montage de meubles"
  | "Autre";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Réalisation avec deux photos prises sous le même angle.
 * Photos authentiques uniquement, dans /public/realisations/ (WebP compressé).
 */
export type Project = {
  title: string;
  category: ProjectCategory;
  /** Pièce, ville et travaux réalisés, en une ligne. */
  summary: string;
  beforeImage: string;
  afterImage: string;
  /** Étiquette de la première photo : « Avant » par défaut. */
  beforeLabel?: string;
  width: number;
  height: number;
  altText: {
    before: string;
    after: string;
  };
};

/** Le premier projet est mis en avant sur l'accueil. */
export const projects: Project[] = [
  {
    title: "Salle de bain avec baignoire",
    category: "Salle de bain",
    summary: "Salle de bain, [VILLE] : faïence effet bois, baignoire et meuble double vasque",
    beforeImage: "/realisations/sdb-bois-avant.webp",
    afterImage: "/realisations/sdb-bois-apres.webp",
    beforeLabel: "Pendant",
    width: 900,
    height: 1200,
    altText: {
      before:
        "Salle de bain pendant les travaux : carrelage effet bois en cours de pose, baignoire protégée",
      after:
        "Salle de bain terminée : mur en carrelage effet bois, baignoire, meuble double vasque et miroir éclairé",
    },
  },
  {
    title: "Cuisine avec îlot",
    category: "Cuisine",
    summary: "Cuisine, [VILLE] : îlot central, façades bois et murs sombres",
    beforeImage: "/realisations/cuisine-ilot-avant.webp",
    afterImage: "/realisations/cuisine-ilot-apres.webp",
    beforeLabel: "Pendant",
    width: 1200,
    height: 900,
    altText: {
      before: "Cuisine avec îlot en fin de chantier, sol encore protégé",
      after:
        "Cuisine terminée : îlot central, meubles hauts en bois, colonnes noires et mur de briques",
    },
  },
];

export type GalleryPhoto = Photo & { category: ProjectCategory; caption: string };

/** Autres photos de chantiers, sans paire avant / après. */
export const gallery: GalleryPhoto[] = [
  {
    src: "/realisations/sdb-verte-1.webp",
    alt: "Salle de bain avec faïence verte en chevrons, vasque à poser, appliques dorées et sèche-serviettes noir",
    caption: "Faïence verte en chevrons et pierre naturelle",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/sdb-verte-3.webp",
    alt: "Meuble de salle de bain en bois avec vasque blanche, miroir rond et appliques",
    caption: "Meuble vasque et rangements sur mesure",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/sdb-marbre.webp",
    alt: "Douche à l'italienne avec carrelage effet marbre gris, niche éclairée et meuble blanc",
    caption: "Douche à l'italienne effet marbre",
    category: "Salle de bain",
    width: 900,
    height: 1350,
  },
  {
    src: "/realisations/sdb-mosaique-1.webp",
    alt: "Salle de bain avec douche en mosaïque grise, paroi vitrée et sol effet parquet",
    caption: "Douche en mosaïque",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/sdb-noire.webp",
    alt: "Petite salle de bain avec douche en carrelage noir, robinetterie dorée et miroir rond",
    caption: "Carrelage noir et finitions dorées",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/sdb-grise.webp",
    alt: "Salle de bain grise avec douche vitrée, meuble vasque en bois et miroir arrondi",
    caption: "Douche vitrée et meuble bois",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/sdb-bois-2.webp",
    alt: "Salle de bain avec meuble double vasque en bois, miroir éclairé et baignoire",
    caption: "Meuble double vasque et miroir éclairé",
    category: "Salle de bain",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/cuisine-verte.webp",
    alt: "Cuisine en angle avec façades vertes, plan de travail bois et étagères ouvertes",
    caption: "Cuisine verte et bois",
    category: "Cuisine",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/cuisine-orange.webp",
    alt: "Cuisine blanche avec îlot et plan bois, mur orange et suspensions",
    caption: "Cuisine blanche avec îlot",
    category: "Cuisine",
    width: 1200,
    height: 900,
  },
  {
    src: "/realisations/appartement-cuisine-1.webp",
    alt: "Kitchenette blanche avec crédence en mosaïque, four encastré et sol effet parquet",
    caption: "Kitchenette d'appartement",
    category: "Cuisine",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/appartement-cuisine-2.webp",
    alt: "Pièce de vie en longueur avec cuisine blanche, sol effet parquet et porte-fenêtre",
    caption: "Appartement rénové : cuisine et sol",
    category: "Cuisine",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/piece-de-vie-1.webp",
    alt: "Grande pièce de vie rénovée avec sol stratifié, mur de briques et cuisine ouverte",
    caption: "Pièce de vie ouverte",
    category: "Parquet",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/appartement-couloir.webp",
    alt: "Couloir rénové avec murs gris-bleu, plinthes blanches et sol effet parquet",
    caption: "Couloir : peinture et sol",
    category: "Peinture",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/appartement-chantier-1.webp",
    alt: "Chantier en cours : ossature métallique de cloisons et isolation contre les murs",
    caption: "Cloisons et isolation en cours",
    category: "Placo",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/appartement-chantier-2.webp",
    alt: "Chantier en cours : cloisons en plaques de plâtre posées, gaines électriques en attente",
    caption: "Plaques de plâtre posées",
    category: "Placo",
    width: 900,
    height: 1200,
  },
  {
    src: "/realisations/escalier.webp",
    alt: "Escalier aux marches en bois vernis et limons noirs",
    caption: "Escalier : marches en bois",
    category: "Autre",
    width: 900,
    height: 1200,
  },
];

/** Photos utilisées ailleurs sur le site (hero, cartes, pages services). */
export const sitePhotos = {
  hero: {
    src: "/realisations/cuisine-ilot-apres.webp",
    alt: "Pièce de vie rénovée : cuisine avec îlot central, meubles en bois, sol stratifié et mur de briques",
    width: 1200,
    height: 900,
  },
  bathroom: {
    src: "/realisations/sdb-verte-2.webp",
    alt: "Salle de bain rénovée avec miroir rond, vasque blanche et faïence verte",
    width: 900,
    height: 1200,
  },
  bathroomPage: {
    src: "/realisations/sdb-marbre.webp",
    alt: "Douche à l'italienne avec carrelage effet marbre et niche éclairée",
    width: 900,
    height: 1350,
  },
  kitchen: {
    src: "/realisations/cuisine-orange.webp",
    alt: "Cuisine blanche avec îlot et plan de travail bois",
    width: 1200,
    height: 900,
  },
  kitchenPage: {
    src: "/realisations/cuisine-verte.webp",
    alt: "Cuisine en angle avec façades vertes et plan de travail bois",
    width: 900,
    height: 1200,
  },
  livingRoom: {
    src: "/realisations/piece-de-vie-1.webp",
    alt: "Pièce de vie ouverte rénovée avec sol stratifié et mur de briques",
    width: 900,
    height: 1200,
  },
  livingRoomPage: {
    src: "/realisations/piece-de-vie-2.webp",
    alt: "Pièce de vie lumineuse avec sol stratifié foncé et murs peints",
    width: 900,
    height: 1200,
  },
} satisfies Record<string, Photo>;
