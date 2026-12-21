# MON FITNESS V2

PWA sportive personnelle conçue en priorité pour iPhone, sans compte utilisateur ni serveur applicatif.

## Fonctionnalités
- Bibliothèque d'exercices personnalisable : description, consignes du préparateur, muscles, matériel, type de mesure, difficulté, variantes, origine, favoris et médias locaux.
- Création et modification de séances avec séries, répétitions, durée, distance, charge, repos, consignes et ordre des exercices.
- Mode entraînement : chrono de travail, récupération, validation manuelle, pause, reprise après fermeture ou mise en arrière-plan.
- Programmes composés de séances avec catégorie et date de début.
- Historique et synthèse des performances par exercice.
- Thèmes clair, sombre ou système.
- Export et restauration JSON.
- Stockage IndexedDB local et fonctionnement hors ligne après le premier chargement.
- Migration de l'historique, du temps de repos et des trois séances de la V1.

## Architecture
- `index.html` : structure PWA.
- `css/app.css` : interface responsive.
- `js/app.js` : navigation, exercices, séances, programmes, chrono et suivi.
- `js/db.js` : stockage IndexedDB et sauvegardes.
- `sw.js` : cache offline versionné.
- `manifest.json` : métadonnées PWA.

## Déploiement GitHub Pages
1. Ouvrir les paramètres du dépôt GitHub.
2. Dans **Pages**, choisir le déploiement depuis une branche.
3. Sélectionner `v2-development` et le dossier `/ (root)`.
4. Enregistrer puis attendre la publication GitHub Pages.
5. Ouvrir l'URL HTTPS fournie depuis Safari sur iPhone.
6. Dans Safari, utiliser **Partager → Sur l'écran d'accueil**.

La V2 est développée sur `v2-development`. La branche `main` est conservée séparément jusqu'à validation complète.

## Données et confidentialité
Toutes les données de l'application sont conservées dans IndexedDB sur l'appareil. Elles ne sont pas automatiquement synchronisées avec iCloud ou un serveur. Les photos et vidéos ajoutées à un exercice sont également stockées localement. Exporter régulièrement une sauvegarde JSON depuis Réglages, idéalement dans Fichiers ou iCloud Drive.

La restauration d'une sauvegarde remplace les données locales de l'application. Conserver une copie avant toute restauration.

## Limites iOS
iOS peut suspendre une PWA en arrière-plan ou lorsque l'écran est verrouillé. Le chronomètre recalcule le temps écoulé à la réouverture, mais les sons et vibrations en arrière-plan ne sont pas garantis. Pour une séance chronométrée, garder l'application au premier plan si possible.

Les tests automatisés contrôlent la syntaxe et les ressources PWA. Une validation finale doit encore être faite sur un vrai iPhone/Safari (installation, stockage, médias, chronomètres et reprise).

## Développement
Servir le dépôt via HTTP/HTTPS (GitHub Pages ou serveur local). L'ouverture directe en `file://` ne fonctionne pas avec les modules JavaScript ES et le service worker.
