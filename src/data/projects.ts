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

/** Raccourci : photo WebP du dossier /public/realisations/. */
function photo(file: string, width: number, height: number, alt: string): Photo {
  return { src: `/realisations/${file}.webp`, width, height, alt };
}

/**
 * Réalisation avant / après. Photos authentiques uniquement,
 * dans /public/realisations/ (WebP compressé).
 */
export type Project = {
  title: string;
  category: ProjectCategory;
  /** Pièce et travaux réalisés, en une ligne. */
  summary: string;
  before: Photo;
  after: Photo;
  /** Étiquette de la première photo : « Avant » par défaut. */
  beforeLabel?: string;
  /**
   * « slider » : curseur avant / après (photos de même format, cadrage proche).
   * « pair » : côte à côte, quand les formats sont trop différents.
   * Dans le hero, curseur seulement si les photos sont parfaitement alignées.
   */
  display: "slider" | "pair";
};

/** Le premier projet est mis en avant sur l'accueil. */
export const projects: Project[] = [
  {
    title: "Séjour avec cheminée",
    category: "Séjour",
    summary: "Séjour : habillage de cheminée, papier peint, rangements et sol",
    beforeLabel: "Pendant",
    display: "pair",
    before: photo(
      "sejour-cheminee-avant",
      739,
      1600,
      "Séjour pendant les travaux : cheminée en cours d'enduit, sol à nu et lustre",
    ),
    after: photo(
      "sejour-cheminee-apres",
      1200,
      554,
      "Séjour terminé : cheminée habillée de carrelage vert, papier peint végétal, banquette et étagères blanches, sol clair",
    ),
  },
  {
    title: "Cuisine blanche",
    category: "Cuisine",
    summary: "Cuisine : pose des meubles, crédence et plan de travail",
    beforeLabel: "Pendant",
    display: "slider",
    before: photo(
      "cuisine-blanche-avant",
      1200,
      675,
      "Cuisine pendant la pose : caissons blancs sans portes, plan de travail et crédence installés",
    ),
    after: photo(
      "cuisine-blanche-apres",
      1200,
      675,
      "Cuisine terminée : meubles blancs, crédence effet bois, plaque de cuisson et hotte",
    ),
  },
  {
    title: "Salle de bain avec baignoire",
    category: "Salle de bain",
    summary: "Salle de bain : faïence effet bois, baignoire et meuble double vasque",
    beforeLabel: "Pendant",
    display: "slider",
    before: photo(
      "sdb-bois-avant",
      900,
      1200,
      "Salle de bain pendant les travaux : carrelage effet bois en cours de pose, baignoire protégée",
    ),
    after: photo(
      "sdb-bois-apres",
      900,
      1200,
      "Salle de bain terminée : mur en carrelage effet bois, baignoire, meuble double vasque et miroir éclairé",
    ),
  },
  {
    title: "Cuisine avec îlot",
    category: "Cuisine",
    summary: "Cuisine : îlot central, façades bois et murs sombres",
    beforeLabel: "Pendant",
    display: "slider",
    before: photo(
      "cuisine-ilot-avant",
      1200,
      900,
      "Cuisine avec îlot en fin de chantier, sol encore protégé",
    ),
    after: photo(
      "cuisine-ilot-apres",
      1200,
      900,
      "Cuisine terminée : îlot central, meubles hauts en bois, colonnes noires et mur de briques",
    ),
  },
];

export type GalleryPhoto = Photo & { category: ProjectCategory; caption: string };

function galleryPhoto(
  category: ProjectCategory,
  caption: string,
  ...args: Parameters<typeof photo>
): GalleryPhoto {
  return { ...photo(...args), category, caption };
}

/** Autres photos de chantiers, sans paire avant / après, classées par pièce. */
export const gallery: GalleryPhoto[] = [
  // Salle de bain
  galleryPhoto("Salle de bain", "Faïence verte en chevrons et pierre naturelle", "sdb-verte-1", 900, 1200, "Salle de bain avec faïence verte en chevrons, vasque à poser, appliques dorées et sèche-serviettes noir"),
  galleryPhoto("Salle de bain", "Douche à l'italienne effet terrazzo", "sdb-terrazzo", 739, 1210, "Douche à l'italienne avec panneaux effet terrazzo, paroi vitrée et colonne de douche noire"),
  galleryPhoto("Salle de bain", "Douche à l'italienne effet marbre", "sdb-marbre", 900, 1350, "Douche à l'italienne avec carrelage effet marbre gris, niche éclairée et meuble blanc"),
  galleryPhoto("Salle de bain", "Miroir rond lumineux et cabine de douche", "sdb-miroir-led", 739, 1600, "Salle de bain avec miroir rond rétroéclairé, lavabo sur meuble bois et cabine de douche"),
  galleryPhoto("Salle de bain", "Meubles bois et parquet", "sdb-bois-clair", 900, 1200, "Salle de bain avec colonne et meuble vasque en bois clair, cabine de douche et étagères"),
  galleryPhoto("Salle de bain", "Douche en mosaïque", "sdb-mosaique-1", 900, 1200, "Salle de bain avec douche en mosaïque grise, paroi vitrée et sol effet parquet"),
  galleryPhoto("Salle de bain", "Carrelage noir et finitions dorées", "sdb-noire", 900, 1200, "Petite salle de bain avec douche en carrelage noir, robinetterie dorée et miroir rond"),
  galleryPhoto("Salle de bain", "Douche vitrée et meuble bois", "sdb-grise", 900, 1200, "Salle de bain grise avec douche vitrée, meuble vasque en bois et miroir arrondi"),
  galleryPhoto("Salle de bain", "Meuble vasque et rangements sur mesure", "sdb-verte-3", 900, 1080, "Meuble de salle de bain en bois avec vasque blanche, miroir rond et appliques"),
  galleryPhoto("Salle de bain", "Meuble double vasque et miroir éclairé", "sdb-bois-2", 900, 1200, "Salle de bain avec meuble double vasque en bois, miroir éclairé et baignoire"),
  // Cuisine
  galleryPhoto("Cuisine", "Cuisine vert sauge en L", "cuisine-sauge", 1200, 675, "Cuisine en L aux façades vert sauge, plan de travail bois, sol stratifié et verrière"),
  galleryPhoto("Cuisine", "Cuisine vert sauge et table", "cuisine-sauge-table", 739, 1600, "Cuisine vert sauge avec crédence bois, four encastré et table en bois sur pieds noirs"),
  galleryPhoto("Cuisine", "Cuisine blanche en angle", "cuisine-angle-blanche", 1200, 900, "Cuisine blanche en angle avec plan de travail bois et ouverture sur la pièce voisine"),
  galleryPhoto("Cuisine", "Cuisine verte et bois", "cuisine-verte", 900, 1200, "Cuisine en angle avec façades vertes, plan de travail bois et étagères ouvertes"),
  galleryPhoto("Cuisine", "Cuisine blanche avec îlot", "cuisine-orange", 1200, 900, "Cuisine blanche avec îlot et plan bois, mur orange et suspensions"),
  galleryPhoto("Cuisine", "Kitchenette d'appartement", "appartement-cuisine-1", 900, 1200, "Kitchenette blanche avec crédence en mosaïque, four encastré et sol effet parquet"),
  galleryPhoto("Cuisine", "Appartement rénové : cuisine et sol", "appartement-cuisine-2", 900, 1200, "Pièce de vie en longueur avec cuisine blanche, sol effet parquet et porte-fenêtre"),
  // Séjour
  galleryPhoto("Séjour", "Séjour : murs, sol et luminaire", "sejour-brique", 1200, 900, "Séjour rénové avec murs clairs, moulures, mur de briques et sol en bois"),
  galleryPhoto("Séjour", "Claustra bois et placard", "appartement-claustra", 1200, 900, "Appartement rénové avec claustra en bois, placard à portes miroir et parquet"),
  galleryPhoto("Séjour", "Pièce de vie ouverte", "piece-de-vie-1", 900, 1200, "Grande pièce de vie rénovée avec sol stratifié, mur de briques et cuisine ouverte"),
  // Peinture et finitions
  galleryPhoto("Peinture", "Entrée : papier peint et verrière", "entree-papier-peint", 739, 1600, "Entrée avec papier peint paysage noir et blanc, verrière noire et sol stratifié"),
  galleryPhoto("Peinture", "Papier peint panoramique", "entree-panoramique", 900, 1200, "Mur habillé d'un papier peint panoramique autour d'une porte, moulures et parquet"),
  galleryPhoto("Peinture", "Chambre : peinture, sol et placards", "chambre-placard", 900, 1200, "Chambre rénovée avec murs clairs, placards blancs sur toute la hauteur et parquet"),
  galleryPhoto("Peinture", "Couloir : peinture et sol", "appartement-couloir", 900, 1200, "Couloir rénové avec murs gris-bleu, plinthes blanches et sol effet parquet"),
  // Placo
  galleryPhoto("Placo", "Cloisons et isolation en cours", "appartement-chantier-1", 900, 1200, "Chantier en cours : ossature métallique de cloisons et isolation contre les murs"),
  galleryPhoto("Placo", "Plaques de plâtre posées", "appartement-chantier-2", 900, 1200, "Chantier en cours : cloisons en plaques de plâtre posées, gaines électriques en attente"),
  // Autres travaux
  galleryPhoto("Autre", "Mezzanine avec claustra bois", "mezzanine-claustra", 739, 1600, "Mezzanine avec garde-corps en claustra bois, escalier droit et papier peint"),
  galleryPhoto("Autre", "Escalier de mezzanine", "mezzanine-escalier", 739, 1600, "Escalier de mezzanine à marches gris clair le long d'un mur en papier peint"),
  galleryPhoto("Autre", "Escalier : marches en bois", "escalier", 900, 1200, "Escalier aux marches en bois vernis et limons noirs"),
];

/** Titres des groupes de la galerie, dans l'ordre d'affichage. */
export const galleryGroups: { category: ProjectCategory; title: string }[] = [
  { category: "Salle de bain", title: "Salles de bain" },
  { category: "Cuisine", title: "Cuisines" },
  { category: "Séjour", title: "Séjours et pièces de vie" },
  { category: "Peinture", title: "Peinture et finitions" },
  { category: "Placo", title: "Placo" },
  { category: "Autre", title: "Mezzanine et escaliers" },
];

/** Photos utilisées ailleurs sur le site (hero, cartes, pages services). */
export const sitePhotos = {
  hero: photo(
    "cuisine-sauge",
    1200,
    675,
    "Cuisine rénovée en L aux façades vert sauge, plan de travail bois, sol stratifié et verrière",
  ),
  bathroom: photo(
    "sdb-verte-2",
    900,
    1200,
    "Salle de bain rénovée avec miroir rond, vasque blanche et faïence verte",
  ),
  bathroomPage: photo(
    "sdb-marbre",
    900,
    1350,
    "Douche à l'italienne avec carrelage effet marbre gris, niche éclairée et meuble blanc",
  ),
  kitchen: photo(
    "cuisine-orange",
    1200,
    900,
    "Cuisine blanche avec îlot et plan de travail bois",
  ),
  kitchenPage: photo(
    "cuisine-sauge-table",
    739,
    1600,
    "Cuisine vert sauge avec crédence bois, four encastré et table en bois",
  ),
  livingRoom: photo(
    "appartement-claustra",
    1200,
    900,
    "Appartement rénové avec claustra en bois, placard à portes miroir et parquet",
  ),
  livingRoomPage: photo(
    "piece-de-vie-1",
    900,
    1200,
    "Grande pièce de vie rénovée avec sol stratifié, mur de briques et cuisine ouverte",
  ),
} satisfies Record<string, Photo>;
