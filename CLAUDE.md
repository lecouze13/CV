# CLAUDE.md — CV

CV personnel en une page : Angular 19 standalone, un seul composant `src/app/app.component.{ts,html,scss}`.
Le contenu (infos perso, formation, compétences, expériences, projets) est dans des tableaux de `app.component.ts` ; le HTML les parcourt.

## Commandes

```bash
npm start        # :4200
npm run build    # dist/
```

## Règles

- Le dépôt GitHub est **public** : pas de téléphone, adresse ou donnée privée, même en commentaire.
- Les fichiers statiques vont dans `public/` (seul dossier d'assets dans `angular.json`). `assets/photo.jpg` est référencé mais absent du dépôt.
- Ajouter un projet perso = une entrée dans le tableau des projets ; garder la même forme que les entrées existantes (`CvEntry`).

## Avant de pousser

Lancer le sous-agent `cv-pre-push-reviewer` (voir `../CLAUDE.md`, section « Relecture avant push »). Le hook
`.claude/hooks/pre-push-gate.py` bloque `git push` tant qu'il n'a pas validé le HEAD.
