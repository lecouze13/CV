# CLAUDE.md — CV

CV personnel : Angular 19 standalone, un seul composant `src/app/app.component.{ts,html,scss}` (refait le 2026-11-03). Imprimé (bouton « Télécharger en PDF »), il tient sur 2 pages A4.
Le contenu (infos perso, certification, langues, logiciels, expériences, projets, formation) est dans des tableaux de `app.component.ts` ; le HTML les parcourt.
Les icônes d'interface sont des tracés SVG dans `src/app/icones.ts` ; les logos de technologies sont dans `src/app/logos.ts`, **fichier généré** par `node scripts/generer-logos.mjs` depuis le paquet `simple-icons` (CC0). Technologie sans logo : `monogramme` dans le tableau `logiciels`.

## Commandes

```bash
npm start        # :4200
npm run build    # dist/ ; index.html contient tout le CV (prérendu : outputMode static, src/main.server.ts), hébergement statique
npx ng test --watch=false --browsers=ChromeHeadless   # 9 tests ; sans Chrome : CHROME_BIN=/chemin/vers/chromium
node scripts/generer-logos.mjs   # régénère src/app/logos.ts
```

## Règles

- Le dépôt GitHub est **public** : pas de téléphone, adresse ou donnée privée, même en commentaire.
- Les fichiers statiques vont dans `public/` (seul dossier d'assets dans `angular.json`) : favicon, `og.png`, `robots.txt`, `sitemap.xml`. Plus de photo.
- Pas d'émoji (un test le vérifie), pas de numéro de téléphone ni de date de naissance. Les liens externes portent `rel="noopener noreferrer"`.
- Ajouter un projet perso = une entrée dans le tableau des projets ; garder la même forme que les entrées existantes (`CvEntry`).
- Toucher à la feuille `@media print` : vérifier que le PDF reste à 2 pages (impression Chromium en A4, marges 8 mm).
