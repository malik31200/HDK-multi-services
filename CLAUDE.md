# HDK Multiservices

## Règle Git obligatoire
- Ne JAMAIS ajouter Claude en co-auteur : aucune ligne "Co-Authored-By"
- Aucune mention de Claude ni lien de session dans les commits et les PR
- Pas de commit ni de push sans ma demande
- Ne jamais commiter de secrets

## Design
Avant tout travail sur l'interface, lis docs/design.md et regarde docs/maquette/. Si un élément manque ou se contredit, demande-moi.
- Mobile d'abord ; bleu marine, bleu vif, doré, fond clair
- Hero compact : titre "Rénovation intérieure à Toulouse et alentours", phrase courte, devis et appel sans défiler, photo visible au moins en partie
- Pas de carrousel automatique ni de vidéo de fond
- Curseur avant/après accessible ; dans le hero seulement si les photos sont bien alignées
- Barre mobile Appeler / Devis sans masquer le contenu
- Textes courts, avant/après visibles tôt, contrastes accessibles

## Projet
Site vitrine multipage, rénovation intérieure à Toulouse et alentours, devis gratuit. Aussi présenté dans mon portfolio.
Services : salle de bain, cuisine, séjour, peinture, placo, plomberie, parquet, montage de meubles.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, export statique (output: 'export'), Cloudflare. Pas de back office ni de base de données.

## Pages
/, /services, /services/renovation-salle-de-bain, /services/renovation-cuisine, /services/renovation-sejour, /realisations, /a-propos, /contact, /mentions-legales, /politique-de-confidentialite

## Contenu
- N'invente rien : avis, chiffres, assurance, certification, SIRET, ancienneté, coordonnées
- Infos manquantes dans un fichier de configuration, avec emplacements visibles
- Réalisations dans un fichier typé : titre, catégorie, photo avant, photo après, texte alternatif
- Lien vers les avis Google seulement s'il est réel
- Pied de page : "Site réalisé par YKA Dev"

## Formulaire
- Nom, téléphone, e-mail, ville, type de travaux, message
- Fonction Cloudflare séparée + Resend
- Validation serveur, Turnstile vérifié côté serveur, messages de succès et d'erreur
- Clés en variables d'environnement
- Information RGPD sous le formulaire

## SEO et performance
- Par page : titre, meta description, URL canonique, un seul H1, Open Graph, contenu unique
- sitemap.xml, robots.txt, LocalBusiness (type le plus précis) sans note ni avis
- Images compressées, dimensions définies, texte alternatif ; image du hero prioritaire
- Objectif Lighthouse 90+, mesuré réellement

## Méthode
- Propose un plan et attends ma validation avant de coder
- Avance par étapes et lance le build à chaque étape
- Code lisible, composants réutilisables
- README avec le déploiement