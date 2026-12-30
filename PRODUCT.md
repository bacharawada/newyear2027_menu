# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Les invités d'un réveillon privé du Nouvel An 2027, famille et amis. Ils reçoivent le lien avant la soirée pour découvrir ce qui sera servi, et retrouvent la même page affichée sur un écran dans la pièce pendant la soirée.

## Product Purpose

Présenter le menu du réveillon 2027 et donner envie avant même d'arriver. Réussi si la page fait l'effet d'une invitation soignée, et si l'on comprend d'un coup d'œil ce qui sera servi.

## Positioning

Un menu fait maison, pour une seule soirée, par l'hôte lui-même. Ce n'est ni un restaurant ni un traiteur : rien à vendre, rien à réserver.

## Operating Context

- Lecture sur téléphone, à tête reposée, via un lien partagé avant la soirée.
- Lecture à distance sur un grand écran (TV ou ordinateur) pendant la soirée, sans interaction.
- Publication statique sur GitHub Pages.

## Capabilities and Constraints

- Tout le menu est en finger food : pas de structure entrée / plat / dessert.
- Les bouchées sont réunies en trois familles légères : les amuse-bouches, les plats en miniature, desserts et boissons.
- Chaque bouchée a un nom, une description courte facultative et une photo.
- Les photos sont générées à partir d'un prompt commun (`PROMPTS.md`), déposées dans `images/` et converties par `scripts/images.mjs`. Une bouchée sans photo doit rester présentable.
- Tout le contenu vit dans `src/menu.js`, où le menu 2027 est saisi (13 pièces). Les prompts des photos sont dans `PROMPTS.md`, avec les mêmes `id`.
- Sur grand écran, un mode écran (`?ecran`) fait défiler les pièces sans intervention. L'horloge 20 h → minuit de la première version a été retirée.
- Stack existante : React 19 + Vite, CSS simple, polices auto-hébergées via `@fontsource` (Bodoni Moda, Julius Sans One, validées par l'hôte).

## Brand Commitments

- Ton demandé par l'hôte : très chic, sobre et élégant.
- Couleurs imposées par l'hôte : vert forêt sombre en dominante, or pour les accents, noir en secondaire.
- Imposé par l'hôte : aucun effet 3D, aucun skeuomorphisme. Aplats uniquement.
- Langue : français.

## Evidence on Hand

- `lastyearmenu.pdf` : le menu 2026 (noir et or, format carte imprimée).
- `2027_brainstorming.jpg` : les pistes de bouchées 2027, non définitives.
- Aucune photo de plat 2027 pour l'instant : chaque pièce affiche son assiette noire vide.

## Product Principles

1. L'invitation avant l'information : la page doit donner envie avant de lister.
2. Lisible à trois mètres comme à trente centimètres.
3. Une seule soirée, un seul hôte : rien de générique, rien de commercial.
4. Le contenu se met à jour dans un seul fichier, sans toucher à la mise en page.
