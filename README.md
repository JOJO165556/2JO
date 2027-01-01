# 2JO Portfolio

Portfolio bilingue (FR/EN) de **Yao Josué HOUNKPATI**, développeur backend (L3 GLSI).

Site en ligne : https://2jo.yjh-dev.workers.dev

## Principe

Une **source de contenu unique typée** (`src/content/`) alimente :

- le site principal (`/`), lisible en HTML/DOM même sans WebGL (avec bloc `<noscript>` pour les lecteurs sans JavaScript) ;
- la route CV imprimable A4 compatible ATS (`/cv?lang=fr|en`) ;
- la génération locale des PDF (`public/cv-fr.pdf` et `public/cv-en.pdf`).

## Stack

- React 19, TypeScript (strict), Vite, Tailwind CSS v4
- React Router, Zustand, GSAP
- Three.js / React Three Fiber / Drei (couche 3D chargée en différé)
- `sharp` (pipeline WebP/AVIF) et Playwright (export PDF du CV)

## Scripts

```bash
npm install          # Installer les dépendances
npm run dev          # Lancer le serveur de développement
npm run typecheck    # Vérifier les types TypeScript
npm run lint         # Vérifier le code avec ESLint
npm run build        # Compiler pour la production (dist/)
npm run images:build # Optimiser les images de assets-bruts/branding/
npm run cv:pdf       # Générer public/cv-fr.pdf et public/cv-en.pdf
```

## Structure

```text
src/
  content/   Source unique typée FR/EN (profil, projets, stack, expériences, certifications)
  ui/        Sections, pages, composants réutilisables et route /cv
  styles/    Tokens CSS Carbone et laiton (thèmes sombre et clair)
  world/     Couche 3D légère en lazy-load (fallback silencieux si WebGL indisponible)
  camera/    Rig caméra lié au scroll
  state/     Store Zustand (langue, thème, section active, intro)
public/      Assets statiques optimisés, SEO (sitemap.xml, robots.txt, og-image.png) et CV PDF
scripts/     Scripts Node (optimisation d'images, export PDF, assets de marque)
```

## Déploiement

Hébergé sur **Cloudflare Workers Static Assets** avec build automatique depuis la branche `main`.

- Build : `npm run build`
- Sortie : `dist/`
- En-têtes de sécurité et cache configurés dans `public/_headers`.

*(Les curieux peuvent jeter un œil à la console du navigateur.)*

## Licence

Code du portfolio par [Yao Josué HOUNKPATI](https://github.com/JOJO165556).
