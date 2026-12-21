# MON FITNESS V2

PWA sportive personnelle conçue en priorité pour iPhone.

## Fonctionnalités V2
- Bibliothèque d'exercices personnalisable : consignes, muscles, matériel, catégorie, mesure et difficulté.
- Création de séances à partir de la bibliothèque, avec séries, répétitions/durée/distance, charge et repos.
- Mode entraînement : validation série par série, récupération chronométrée, pause et reprise.
- Programmes composés de séances.
- Historique des entraînements.
- Thème clair/sombre.
- Sauvegarde et restauration JSON.
- Stockage local IndexedDB, sans compte ni serveur.

## Architecture
- `index.html` : shell PWA.
- `css/app.css` : design responsive.
- `js/db.js` : IndexedDB et import/export.
- `js/app.js` : navigation, exercices, séances, programmes et suivi.
- `sw.js` : cache offline versionné.

## Lancer en local
Servir le dépôt via HTTP/HTTPS (par exemple GitHub Pages). Les modules JavaScript ES ne fonctionnent pas en ouvrant directement `index.html` avec `file://`.

## Données et confidentialité
Les données sont conservées dans IndexedDB sur l'appareil. Elles ne sont pas automatiquement synchronisées avec iCloud ou un serveur. Exporter régulièrement une sauvegarde JSON depuis Réglages.

## Développement
La V2 est développée sur `v2-development`. La branche `main` reste intacte jusqu'à validation complète, notamment sur iPhone.
