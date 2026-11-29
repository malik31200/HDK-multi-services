# HDK Multiservices

Site vitrine Next.js pour les services de rénovation intérieure à Toulouse et
aux alentours. Le site est exporté en fichiers statiques pour Cloudflare Pages ;
le formulaire est traité séparément par une Cloudflare Pages Function.

## Développement

```bash
npm install
npm run dev
```

Le build de production génère le site statique dans `out/` :

```bash
npm run lint
npm run build
```

## Déploiement Cloudflare Pages

Configurer le projet Cloudflare Pages avec :

- **Commande de build :** `npm run build`
- **Répertoire de sortie :** `out`
- **Runtime Functions :** le dossier `functions/` du dépôt, qui contient
  l’endpoint `POST /api/contact`

Configurer ces variables dans Cloudflare Pages avant le build ou dans
l’environnement de la Function :

| Variable | Où | Utilisation |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Build | Domaine canonique, Open Graph et sitemap, par exemple `https://votre-domaine.fr` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build | Affichage du widget Turnstile |
| `TURNSTILE_SECRET_KEY` | Secret de la Function | Vérification serveur Turnstile |
| `TURNSTILE_EXPECTED_HOSTNAME` | Function, facultatif | Vérification de l’hôte retourné par Turnstile |
| `RESEND_API_KEY` | Secret de la Function | Envoi du message par Resend |
| `RESEND_FROM_EMAIL` | Function | Adresse expéditrice autorisée dans Resend |
| `CONTACT_TO_EMAIL` | Function | Adresse qui reçoit les demandes |

`NEXT_PUBLIC_SITE_URL` doit être une URL absolue sans chemin. Sans domaine
configuré, les canonicals et le sitemap restent volontairement absents plutôt
que d’utiliser une adresse fictive. La liste des URLs du sitemap est définie
dans `src/app/sitemap.ts`.

Copier `.env.example` vers `.env.local` pour le développement local. Ne jamais
commiter les vraies clés ; les secrets de production doivent être configurés
dans Cloudflare.

## Contenu à fournir avant la mise en ligne

- Remplacer les emplacements provisoires par le logo et les photos du client.
- Ajouter les projets confirmés dans `src/data/projects.ts` avec leurs photos
  avant/après et leurs textes alternatifs.
- Compléter les coordonnées et informations légales entre crochets dans
  `src/config/site.ts` et les pages légales.
- Configurer les variables Cloudflare et vérifier l’envoi réel du formulaire.
- Vérifier les mentions relatives à la confidentialité avant publication.

Les éléments entre crochets et les emplacements visuels sont des marqueurs de
contenu manquant, pas des informations ni des réalisations réelles.

## Photos et réalisations

- Les originaux du client sont dans `photos-originales/` (ignoré par Git, jamais publié).
- Les photos publiées sont dans `public/realisations/`, en WebP compressé
  (900 px de large en portrait, 1 200 px en paysage, qualité 72).
- Elles sont déclarées dans `src/data/projects.ts` :
  - `projects` : paires avant / après prises sous le même angle (curseur sur /realisations,
    la première paire est aussi sur l'accueil) ;
  - `gallery` : autres photos de chantiers ;
  - `sitePhotos` : photos du hero, des cartes et des pages services.
- Chaque photo a des dimensions et un texte alternatif descriptif.

## Démo et indexation

Tant que `NEXT_PUBLIC_SITE_URL` n'est pas défini, le site n'est pas indexé :
`robots.txt` bloque les robots et chaque page porte `noindex, nofollow`.
On peut donc publier une démo sur `*.pages.dev` sans qu'elle apparaisse sur Google.
Définir `NEXT_PUBLIC_SITE_URL` avec le domaine final, une fois le site terminé,
ouvre l'indexation et remplit le sitemap.
