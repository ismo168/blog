# Site d'Ismaila Ouedraogo — guide d'édition (RStudio + Git)

## Où est quoi ?

```
blog/
├── index.html · publications.html · research.html · cv.html   ← pages ANGLAIS
├── fr/                                                        ← pages FRANÇAIS (mêmes noms)
│   └── index.html · publications.html · research.html · cv.html
├── content/                    ← ✏️ LÀ OÙ VOUS AJOUTEZ VOS CONTENUS
│   ├── profile.js              contact : e-mail, ORCID, LinkedIn, GitHub, ResearchGate
│   ├── publications.js         liste des publications
│   ├── datasets.js             jeux de données & corpus
│   ├── projects.js             projets de recherche
│   └── translations-fr.js      traductions françaises (abstracts, rôles, descriptions)
├── files/
│   ├── publications/           PDF des publications (optionnel)
│   └── cv/                     CV public (optionnel)
└── assets/                     ← design : ne touchez que si besoin
    ├── css/styles.css          couleurs et mise en page
    ├── js/app.js               fonctionnement (filtres, traduction)
    └── img/                    photo, icône
```

Les pages se mettent à jour toutes seules : **FR et EN lisent les mêmes fichiers de `content/`**.

## Ajouter une publication
1. Ouvrez `content/publications.js` dans RStudio.
2. Copiez un bloc `{ ... }` existant, collez-le **juste après `[`** (en haut), mettez une virgule entre les blocs.
3. Modifiez : `year`, `type`, `title`, `authors`, `venue`, `details`, `doi`, `abstract`, `tags`.
   - `featured: true` → elle apparaît aussi sur la page d'accueil.
   - `pdf: "files/publications/mon-article.pdf"` → ajoute un lien PDF.
4. (Option) Pour le français, ajoutez dans `content/translations-fr.js`, dans `pubs`, une ligne avec le **DOI** comme clé :
   `"10.xxxx/yyyy": {tags:["..."], abstract:"..."},` — sans traduction, l'anglais est affiché.

Modèle à copier :
```js
  {
    year: 2026,
    type: "journal",            // journal | conference | chapter | preprint
    featured: false,
    title: "Titre de l'article",
    authors: ["Ismaila Ouedraogo","Prénom Nom"],
    venue: "Nom de la revue",
    details: "12(3), 45–67",
    doi: "10.xxxx/xxxxx",
    abstract: "Résumé court en une ou deux phrases.",
    tags: ["Mot-clé 1","Mot-clé 2"]
  },
```

## Ajouter un jeu de données / un projet
Même principe dans `content/datasets.js` et `content/projects.js` (copier un bloc, modifier).
Traduction française : `content/translations-fr.js`, section `datasets` ou `projects` (clé = titre anglais exact).

## Modifier le contact
`content/profile.js` : changez l'e-mail ou les liens, ça s'applique à toutes les pages.
Textes « À propos », « Contact », CV : directement dans `index.html`, `cv.html` (anglais) et `fr/index.html`, `fr/cv.html` (français).

## Voir le résultat en local
Double-cliquez sur `index.html` (le dossier doit être extrait, pas ouvert dans le zip).
Après chaque modification, rechargez la page (F5).

## Publier (Terminal RStudio ou Git Bash, dans le dossier du site)
```bash
git add -A
git commit -m "Ajout publication X"
git push origin main
```
Le site se met à jour sur https://ismo168.github.io/blog/ après 1 à 2 minutes.
