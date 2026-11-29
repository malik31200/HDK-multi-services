Design : HDK Multiservices

Ce fichier décrit l'apparence du site. Maquette de référence : Accueil uniquement, pas encore validée.

Intention

Moderne, aéré, rassurant, sans effet « template ». Fond clair, bleu marine, bleu vif, touches dorées. Textes courts. Mobile d'abord.

Couleurs
css
:root {
  --marine: #0F2147;           /* titres, texte, sections sombres */
  --bleu: #1A55D6;             /* action principale, liens */
  --or: #D8AE52;               /* décor, ou texte sur marine */
  --or-fonce: #775710;         /* texte doré sur fond clair */
  --fond: #F7F8FB;
  --fond-doux: #E9EEF8;        /* section formulaire */
  --blanc: #FFFFFF;
  --texte-secondaire: #475470;
  --texte-sur-marine: #D5DDEF;
  --filet: #DCE1EC;
  --filet-sur-marine: #45598A;
  --bord-champ: #6B7690;
}
Ne jamais écrire en --or sur un fond clair.
Viser un contraste d'au moins 4,5:1 pour le texte, et 3:1 pour les bords de champs et le focus.
Typographie (Google Fonts)
Titres : Bricolage Grotesque, 700 et 800
Texte : Figtree, 400, 600 et 700
Élément	Mobile	Ordinateur
h1 (800, interligne 1.08, espacement -0.02em)	32 px	54 px
h2 (700, interligne 1.1, espacement -0.015em)	28 px	42 px
Texte d'introduction	16 px	19 à 20 px
Texte courant	15 à 16 px	15 à 16 px

Écrire les tailles en rem dans le code. Texte des champs : 16 px minimum.

Mise en page
Largeur maximale du contenu : 1180 px
Marges des sections : 48 px 20 px (mobile), 96 px 48 px (ordinateur)
Points de bascule proposés (à tester) : 768 px pour les grilles, 1100 px pour le menu complet
Arrondis : boutons et champs 10 px, images 14 px, formulaire 16 px, cartes 18 px
Signature : le mètre ruban

Filet doré gradué, 96 × 10 px, au-dessus des titres de section et du h1 sur ordinateur. Décoratif (aria-hidden="true"). Ne pas le multiplier ailleurs.

Composants

Boutons : hauteur minimale 52 px, texte 17 px en 700, bordure de 2 px.

Principal : fond bleu, texte blanc (« Devis gratuit »)
Appel : fond blanc, bordure et texte marine, icône téléphone

En-tête : fond blanc. Menu repliable sur mobile ; liens et bouton « Devis gratuit » sur ordinateur. La page active est soulignée en or (3 px).

Hero : compact. Titre, phrase courte, deux boutons, photo. Une colonne sur mobile, deux sur ordinateur. Les boutons sont visibles sans défiler, et la photo au moins en partie. Ni carrousel ni vidéo.

Avant / après : juste après le hero, sur fond marine. Deux images sous le même angle, empilées sur mobile et côte à côte sur ordinateur. Étiquettes « Avant » (blanche) et « Après » (dorée).

Services : salle de bain, cuisine et séjour en cartes avec photo. Les cinq autres en liste sobre séparée par des filets, pas en cartes.

Étapes : liste ordonnée, numéros dorés dans des ronds marine. Verticale sur mobile, 4 colonnes sur ordinateur.

Formulaire : carte blanche avec bord supérieur doré de 5 px. Libellé toujours visible, champs de 50 px minimum. Une colonne sur mobile, deux sur ordinateur.

Barre mobile : Appeler et Devis, 76 px, à deux boutons égaux. Si elle est fixe, réserver sa hauteur en bas de page et ajouter env(safe-area-inset-bottom). Elle ne doit masquer ni contenu ni champ.

Pied de page : fond marine, avec pages, contact et mentions. Inclure « Site réalisé par YKA Dev ».

Images
Recadrage en object-fit: cover, avec un texte alt descriptif.
Les illustrations actuelles sont provisoires et à remplacer par de vraies photos. Ne jamais les présenter comme des réalisations.
Logo

Utiliser le logo actuel du client (fichier à ajouter). Les propositions ne servent que s'il en choisit une.

Accessibilité
Zones tactiles d'au moins 44 × 44 px
Focus visible : contour de 3 px, bleu sur fond clair et doré sur fond marine
Navigation au clavier, vrais liens et boutons
Respecter prefers-reduced-motion si des animations sont ajoutées
Interdits

Avis, chiffres, certifications, assurances, ancienneté ou coordonnées inventés. Les infos manquantes restent [ENTRE CROCHETS].