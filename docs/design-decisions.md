# Décisions visuelles et éditoriales : Portfolio 2JO

Ce document fige la direction artistique et éditoriale avant le développement de l'interface.

## 1. Identité et positionnement

- **Nom** : Yao Josué HOUNKPATI
- **Titre** : `Développeur Backend | L3 GLSI` / `Backend Developer | Software Engineering Student`
- **Devise** : `Comprendre, tester, concevoir.` / `Understand, test, design.`
- **Cap** : ambition **System Architect**. **System Design** en transversal (toujours en verbe d'effort : « j'approfondis »), **SRE** approfondi en parallèle comme atout complémentaire au System Design, **DevOps** en complémentaire (pas de focus Data).
- **Langues** : FR et EN dès le jour 1 (`L10n = { fr: string; en: string }`).
- **Expériences** :
  - Stage chez **KAUZA** : du 22 juin au 22 août 2026.
  - Poste contractuel actuel chez **KAUZA** : depuis septembre 2026.
- **Formation** :
  - FDS, Université de Lomé (L1 Maths) : 2023 à 2024.
  - IAI-Togo (Génie Logiciel et Systèmes d'Information) : depuis 2024.

## 2. Palette (60-30-10, Carbone et laiton, thème sombre par défaut)

Contrastes pensés pour **WCAG AA** (au moins 4,5:1 pour le texte). Une bascule clair/sombre sera ajoutée à l'étape 11 (variante claire : fond papier cassé `#F6F5F1`, accent laiton assombri). Le CV imprimé (`/cv`) reste toujours sur fond blanc via `@media print`.

```css
:root {
  /* 60 % : fond carbone neutre */
  --bg: #111110;
  --bg-elev: #151513;

  /* 30 % : surfaces */
  --surface: #191917;
  --surface-2: #22211E;
  --border: rgb(255 255 255 / 0.09);

  /* Texte ivoire doux */
  --text: #ECEAE4;
  --text-muted: #A19E95;

  /* 10 % : accent unique (laiton mat) */
  --accent: #D99A4E;
  --accent-ink: #14100B;
  --accent-glow: rgb(217 154 78 / 0.32);

  /* Statuts (jamais décoratifs, jamais la couleur seule) */
  --ok: #5FB88B;
  --warn: #94A8B8;
  --err: #D96B62;

  /* Typographie */
  --font-display: "Space Grotesk Variable", system-ui, sans-serif;
  --font-body: "Sora Variable", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;

  /* Géométrie et mouvement */
  --radius: 14px;
  --shadow: 0 10px 30px rgb(0 0 0 / 0.38);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --t-fast: 0.2s;
  --t-slow: 0.7s;
}
```

### Garde-fous couleur
- **Laiton mat (`--accent`)** : boutons principaux, mots-clés techniques, focus clavier, lueur des flux 3D et fissures.
- **Neutre / ardoise (`--warn`)** : badge « Démo hors ligne, captures » avec icône, pour laisser le laiton exclusif aux actions.
- **Vert (`--ok`)** : badge « Open source » si utilisé.
- **Rouge (`--err`)** : vraies erreurs uniquement (par exemple un repli 2D déclenché).
- **Logos 3D (chute)** : traitement monochrome unifié en `--text` à 90 %.
- Toujours associer une **icône ou un mot** à une couleur d'état.
- Aucune pastille colorée décorative.

## 3. Typographie et performance des polices

| Usage | Police | Package auto-hébergé |
| :--- | :--- | :--- |
| Titres, devise | Space Grotesk Variable | `@fontsource-variable/space-grotesk` |
| Texte courant | Sora Variable | `@fontsource-variable/sora` |
| Stack, terminal, code, dates | JetBrains Mono Variable | `@fontsource-variable/jetbrains-mono` |

- Sous-ensemble `latin` uniquement, `font-display: swap`, sans Google Fonts.
- Précharger uniquement la police des titres (`Space Grotesk Variable`).
- Pour la 3D (`drei <Text>` / Troika) : fournir des fichiers `.woff`, `.ttf` ou `.otf` (Troika ne lit pas `.woff2`).

## 4. Règles d'écriture

- **Aucun tiret cadratin** dans les textes du site, du CV et de la documentation. Utiliser des virgules, deux-points, parenthèses ou phrases courtes.
- **Symboles humanisés** : éviter les flèches et puces mécaniques dans la prose. Préférer un français et un anglais naturels.

## 5. Layout, échelle et mouvement

- Tailles fluides via `clamp()`, grille 12 colonnes, espacements multiples de 8 px.
- **Un seul rayon d'angle** (`--radius: 14px`) et **une seule échelle d'ombres** (`--shadow`).
- **Une courbe** (`--ease`) et **deux durées** (`--t-fast: 0.2s`, `--t-slow: 0.7s`) partout (CSS et GSAP).
- `100dvh` (jamais `100vh`), `env(safe-area-inset-*)`, zones tactiles d'au moins 44 px.
- Largeurs de validation : 360 px, 768 px, 1280 px et 1920 px.
- Respect strict de `prefers-reduced-motion: reduce` (état final direct).

## 6. Composants signature

- **Boutons miroir (`.btn-mirror`)** : verre dépoli translucide et reflet diagonal `::after` au survol (sans `-webkit-box-reflect`). Réservé à 3 à 5 boutons principaux (Contact, CV, GitHub).
- **Cartes de projets (DOM et GSAP)** : paquet de 1 à 3 captures distribuées au scroll, inclinaison 3D au curseur (desktop) ou tap au premier plan (mobile), galerie clavier, balayage tactile et touche Échap. Badge « Démo hors ligne, captures » si `offlineDemo: true`. Schéma SVG draw.io si 0 capture. Icône de cadenas fermé (`lock`) pour les dépôts privés et cadenas ouvert (`unlocked`) pour les dépôts publics, sans mention texte ajoutée.
- **Certifications et badges (DOM)** : section placée après Projets. Séparation stricte niveau 1 (`Certifications` par examen vs `Formations et badges`), filtres niveau 2 par thème (`dev-data`, `cloud-infra`, `security-network`, `other`). Quatre entrées mises en avant à l'ouverture (`neo4j-pro`, `oci-foundations`, `fcc-relational-db`, `hr-sql-intermediate`), le reste replié.

## 7. Liens et contact (sans formulaire)

- **LinkedIn** : `https://www.linkedin.com/in/josue-hounkpati/` (`rel="noopener noreferrer"`)
- **GitHub** : `https://github.com/JOJO165556` (`rel="noopener noreferrer"`)
- **WhatsApp** : `https://wa.me/22893983806?text=...` (message FR/EN pré-rempli et encodé)
- **E-mail** : assemblé dynamiquement en JS au clic (jamais en clair dans le HTML)
- **Credly** : `https://www.credly.com/users/josue-hounkpati`
- **UNODC (vérification directe)** : `https://elearningunodc.org/admin/tool/certificate/index.php?code=4307239404YH`
