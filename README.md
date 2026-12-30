# Menu du réveillon 2027

- **Contenu** : tout est dans `src/menu.js`.
- **Images** : déposer dans `images/` un fichier nommé comme l'`id` du plat (`foie-gras.png`). Recadrage et compression automatiques au lancement.
- **Prompts** : `PROMPTS.md`.

## Voir le site en local

    npm install
    npm run dev

Après l'ajout d'une image, relancer `npm run dev`.

## Afficher le menu sur un écran

Ajouter `?ecran` à l'adresse : les pièces défilent toutes seules, une toutes les 7 secondes, en boucle.
Le bouton « Défilement automatique » en haut à droite fait la même chose. Au clavier : flèches pour passer d'une pièce à l'autre.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub et y pousser ce dossier sur la branche `main`.
2. Dans le dépôt : Settings > Pages > Source : **GitHub Actions**.
3. Chaque push sur `main` republie le site. Si le premier déploiement a échoué avant l'étape 2, le relancer depuis l'onglet Actions.
