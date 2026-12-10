# Portfolio

Mon site perso, en ligne sur [rayan-outili.fr](https://rayan-outili.fr).

Fait avec [Astro](https://astro.build) en site statique. Le navigateur ne reçoit que du HTML et les quelques scripts d'animation écrits avec [GSAP](https://gsap.com).

## Organisation

- `src/data/` le contenu du site (accueil, parcours, compétences, expériences et projets)
- `src/components/` une section de la page par composant
- `src/scripts/` les animations et les interactions, un fichier par sujet
- `src/styles/` les couleurs des deux thèmes et les styles communs
- `src/assets/` les captures d'Atlas Party, optimisées au build

## Lancer en local

```bash
npm install
npm run dev
```

`npm run build` vérifie les types avec `astro check` puis génère le site dans `dist/`.

## Déployer

Le site est publié sur GitHub Pages depuis la branche `gh-pages`.

```bash
npm run deploy
```

L'ancienne version du site, en React, est gardée dans la release `v1.0`.
