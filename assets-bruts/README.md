# assets-bruts

Dossier de travail **hors bundle** pour déposer les médias sources avant optimisation (`npm run images:build` à l'étape 4).

## Structure

- `projects/<id>/` : captures brutes d'un projet (1 à 3 images PNG/JPG haute résolution).
- `schemas/` : schémas d'architecture exportés depuis draw.io en SVG (pour les projets sans capture).
- `branding/` : photo de profil ou logo éventuel (si ajouté plus tard).

## Checklist avant de déposer une capture

- [ ] Aucun jeton API, mot de passe, clé ou cookie visible.
- [ ] Aucune adresse e-mail ou donnée personnelle de tiers.
- [ ] Aucune URL interne, IP privée ou domaine privé non destiné au public.
- [ ] Nommage simple : `1.png`, `2.png`, `3.png` dans `projects/<id>/`.
