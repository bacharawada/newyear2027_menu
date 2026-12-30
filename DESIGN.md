---
name: Menu du réveillon 2027
description: Les bouchées du réveillon, enfilées une à une sur un fil d'or, en aplats vert forêt, noir et or.
colors:
  foret: "#0c3324"
  noir: "#000"
  or: "#cfa64a"
  or-clair: "#ecd394"
  or-sourd: "#8a6d2c"
  ivoire: "#f4f0e2"
  ivoire-doux: "#c9cdb9"
typography:
  display:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "min(58vw, 38svh)"
    fontWeight: 400
    lineHeight: 0.8
    fontFeature: "'lnum'"
    fontVariation: "'opsz' 16"
  display-plein:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "clamp(8rem, 36vw, 30rem)"
    fontWeight: 400
    lineHeight: 0.85
    fontFeature: "'lnum'"
  headline:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "clamp(2.25rem, 9vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.12
  body:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Julius Sans One', 'Gill Sans', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.22em"
  compte:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni MT', Didot, serif"
    fontSize: "max(1rem, 2.8svh)"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'lnum', 'tnum'"
rounded:
  rond: "50%"
spacing:
  marge: "1.5rem"
  trait: "1px"
components:
  ecrin:
    backgroundColor: "{colors.foret}"
    rounded: "{rounded.rond}"
    padding: "3.4%"
    width: "min(68vw, 20rem)"
  ecrin-vide:
    backgroundColor: "{colors.noir}"
    rounded: "{rounded.rond}"
  texte-piece:
    backgroundColor: "{colors.foret}"
    textColor: "{colors.ivoire}"
    typography: "{typography.title}"
    padding: "1.25rem 0.75rem 1.5rem"
    width: "23rem"
  bandeau-famille:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.or}"
    typography: "{typography.label}"
    padding: "1rem 1.5rem"
  etiquette-famille:
    textColor: "{colors.or-clair}"
    typography: "{typography.label}"
    height: "2.75rem"
  bouton-ecran:
    textColor: "{colors.or-clair}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
  compte:
    textColor: "{colors.or-clair}"
    typography: "{typography.compte}"
  minuit:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.ivoire}"
    typography: "{typography.headline}"
    padding: "4rem 1.5rem"
---

# Design System: Menu du réveillon 2027

## Overview

**Creative North Star: "La vitrine du joaillier, à plat"**

Chaque bouchée est une pièce de joaillerie enfilée sur un seul fil d'or. Une seule pièce est tenue en avant à la fois. La vitrine est traduite à plat, à la demande de l'hôte : l'étagère est devenue un fil, la lumière est devenue une différence de taille. Il n'y a ni relief ni matière, seulement des aplats et des traits fins.

Le fond est vert forêt. Le noir vient en second : une bande en bas de la scène large, les bandeaux de famille, les écrins vides et la section de minuit. L'or ne remplit jamais une surface, il trace des traits et colore des libellés. Le millésime est écrit en très grands chiffres didones, en simple contour le long du parcours, puis en or plein dans la section de clôture.

Le système refuse la carte de menu festive noir et or avec ses photos encadrées et ses paillettes. Il refuse aussi tout effet de profondeur : pas d'ombre, pas de halo, pas de flou, pas de texture, pas de perspective.

**Key Characteristics:**
- Aplats uniquement, trois familles de couleur : vert forêt, noir, or.
- Un fil d'or continu, vertical sur téléphone, horizontal sur grand écran.
- Des écrins ronds : un anneau d'or, un intervalle vert, un disque.
- L'état se lit dans la forme du trait, la pièce tenue se lit dans sa taille.
- Bodoni Moda pour tout ce qui se lit, Julius Sans One pour les libellés courts en capitales.
- Lisible sur un téléphone tenu en main et sur un écran regardé à trois mètres.

## Colors

Une palette de sept valeurs, toutes en aplat : un vert profond, le noir pur, trois ors de rôle distinct et deux ivoires pour le texte.

### Primary
- **Vert forêt** (`--foret`, #0c3324) : le fond de la page et de la scène. Il remplit aussi l'intervalle des écrins et le bloc de texte des pièces, ce qui masque le fil derrière eux.

### Secondary
- **Noir** (`--noir`, #000) : la bande basse de la scène large, les bandeaux de famille collants, le disque des écrins vides, la section de minuit. C'est aussi la couleur du texte sélectionné.

### Tertiary
- **Or** (`--or`, #cfa64a) : le fil, l'anneau des écrins, le trait de l'état en cours, le titre de la page, les bandeaux de famille, le millésime plein de minuit.
- **Or clair** (`--or-clair`, #ecd394) : le texte des libellés interactifs (familles, défilement automatique), le compte, le contour de focus.
- **Or sourd** (`--or-sourd`, #8a6d2c) : les traits au repos, le liseré intérieur de l'écrin vide, le contour du millésime, la barre de défilement. Il ne porte jamais de texte.

### Neutral
- **Ivoire** (`--ivoire`, #f4f0e2) : le texte principal, les noms des pièces, le vœu.
- **Ivoire doux** (`--ivoire-doux`, #c9cdb9) : les compositions des pièces et la mention de brouillon.

### Named Rules
**The Trois Couleurs Rule.** Vert forêt en dominante, or pour les accents, noir en secondaire. Ce choix vient de l'hôte et ne se discute pas. Aucune autre teinte n'entre dans l'interface, les ivoires ne servent qu'au texte.

**The Or en Trait Rule.** L'or dessine des traits et colore des libellés. Il ne remplit aucune surface. La seule forme pleine en or est le millésime de la section de minuit.

**The Or Sourd Muet Rule.** L'or sourd fait environ 2,8:1 sur le vert forêt. Il sert aux traits et aux contours décoratifs, jamais à un mot qu'il faut lire.

## Typography

**Display Font:** Bodoni Moda Variable (repli : Bodoni MT, Didot, serif), auto-hébergée par `@fontsource-variable/bodoni-moda`, avec l'axe de corps optique en romain et en italique.
**Body Font:** la même Bodoni Moda, en romain.
**Label Font:** Julius Sans One (repli : Gill Sans, sans-serif), auto-hébergée par `@fontsource/julius-sans-one`, graisse 400 seulement.

Une didone à fort contraste porte le millésime, les noms et le texte courant. Une linéale fine en capitales espacées porte les libellés, comme une gravure sur un cartel. Toutes les graisses sont à 400 : la hiérarchie vient de la taille, de l'italique et de la couleur.

### Hierarchy
- **Display** (400, `min(58vw, 38svh)`, interligne 0.8, chiffres alignés) : le millésime en contour, coupé en « 20 » et « 27 ». Sur téléphone les deux moitiés s'empilent et occupent la largeur, sans jamais dépasser la hauteur de l'écran. Sur la scène large elles passent à `min(50svh, 27vw)` et s'écartent de part et d'autre de la pièce tenue. Le contour est tracé en `--or-sourd` à l'épaisseur `--trait`, avec le corps optique 16 pour que les déliés restent distincts.
- **Display plein** (400, `clamp(8rem, 36vw, 30rem)`, interligne 0.85) : le millésime en or plein, dans la section de minuit seulement.
- **Headline** (italique 400, `clamp(2.25rem, 9vw, 5.5rem)`, interligne 1.05) : le vœu de la section de minuit.
- **Title** (italique 400, 2rem, interligne 1.12, `text-wrap: balance`) : le nom d'une pièce. Sur la scène large il passe à `max(2rem, min(6.6svh, 4.2vw))`.
- **Body** (romain 400, 1.0625rem, interligne 1.5, `text-wrap: pretty`) : la composition d'une pièce, dans un bloc de 23rem au plus. Sur la scène large : `max(1rem, min(2.9svh, 2vw))`, interligne 1.4, 44ch au plus.
- **Label** (400, `--petit` soit 0.8125rem, interligne 1.4, espacement 0.22em, capitales) : titre de la page, familles, bandeaux, bouton de défilement. Sur la scène large `--petit` suit l'écran : `max(0.75rem, min(1.9svh, 1.25vw))`, puis `min(2.2svh, 1.4vw)` à partir de 1000px de haut.
- **Compte** (400, `max(1rem, 2.8svh)`, chiffres alignés et tabulaires) : le rang de la pièce tenue, « 01 / 13 », en or clair.

### Named Rules
**The Capitales Gravées Rule.** Les capitales espacées de Julius Sans One sont réservées aux libellés courts. Tout ce qui se lit comme une phrase est en Bodoni romain, et les noms des pièces en Bodoni italique.

**The Millésime Rule.** Le millésime est en contour tout le long du parcours. Il ne devient or plein que dans la section de minuit, et c'est ce passage qui marque la fin.

## Layout

Il y a deux mises en page, choisies par une seule condition : `(min-width: 60rem) and (min-aspect-ratio: 4/3)`. Tout ce qui ne la remplit pas (téléphone, tablette debout, fenêtre étroite) reçoit le fil vertical.

**Le fil vertical.** Une colonne centrée. Dans l'ordre : le titre, le millésime empilé, les trois familles, puis le fil. Le fil est un trait vertical au milieu de l'écran (`left: 50%`). Les pièces s'y succèdent, chacune avec son écrin de `min(68vw, 20rem)` et son texte dessous. Chaque famille s'ouvre par un bandeau noir collant en haut de l'écran. La marge latérale est `--marge` (1.5rem). L'espace au-dessus d'une pièce est 2.5rem.

**La scène large.** Une scène collante de la hauteur de l'écran (`100svh`), sur une grille de trois rangées : l'en-tête (`--tete`, 11svh), la vitrine (le reste), la bande basse noire (`--bande`, 32svh). La bande porte les familles à gauche, le cartel de la pièce tenue au centre et le compte à droite. Le fil est couché à mi-hauteur de la vitrine. Les pièces sont espacées de `--pas-x` (92 % du diamètre `--diam`, lui-même `min(41svh, 30vw)`). Le défilement vertical de la page fait glisser le fil : chaque pièce vaut `--pas` (52svh) de défilement.

Sur la scène large les dimensions sont exprimées en `svh` et `vw` pour que la composition garde ses proportions du portable à la télévision. À partir de 1000px de haut (un écran de salon en 1080 lignes), `--trait` passe à 2px et les libellés grandissent, pour rester lisibles de loin.

**La section de minuit.** Un écran entier (`min-height: 100svh`) sur fond noir, contenu centré, 1.5rem entre le vœu et le millésime.

## Elevation & Depth

Le système est plat. Il n'y a aucune ombre, aucun halo, aucun flou, aucune texture, aucune perspective. La seule fonction `linear-gradient` du code a deux arrêts confondus : elle sépare le vert de la bande noire par une limite nette et ne produit aucun dégradé visible.

L'ordre des plans se fait par recouvrement d'aplats. L'écrin et le bloc de texte ont un fond vert forêt, ce qui interrompt le fil derrière eux. Sur la scène large, les pièces passent devant le millésime en contour.

### Named Rules
**The Aplat Rule.** Aucun dégradé utilisé comme modelé, aucune ombre, aucun halo, aucun flou, aucune texture, aucune perspective, aucun effet 3D, aucun skeuomorphisme. Cette règle vient de l'hôte.

**The Taille Seule Rule.** La pièce tenue se distingue par sa taille et rien d'autre. Sur la scène large, la taille décroît en s'éloignant du centre comme un collier en chute : la voisine immédiate fait 34 % du diamètre de la pièce tenue, les suivantes 20 %. Sur le fil vertical, il passe de 0.8 à 1 quand il traverse le milieu de l'écran. Aucune pièce n'est voilée ni atténuée.

## Shapes

Deux formes seulement : le cercle et le trait.

Les écrins, les photos et les disques vides sont des cercles (`border-radius: 50%`). Tout le reste est à angle droit : la bande, les bandeaux, la section de minuit n'ont aucun arrondi.

Les traits ont tous l'épaisseur `--trait` (1px, 2px à partir de 1000px de haut). Il n'y a pas de bordure épaisse, pas de filet décoratif, pas d'ornement.

## Components

### Écrin
Un serti clos vu de face : un anneau d'or (`--trait`, `--or`), un intervalle vert forêt (padding de 3.4 %), puis le disque. Le disque est la photo de la bouchée, recadrée en cercle (`object-fit: cover`). `scripts/images.mjs` cadre chaque photo au ras de son assiette : le bord de l'assiette est le bord du disque, la nappe ne paraît pas, et toutes les assiettes ont la même taille.

### Écrin vide
Une pièce sans photo reste présentable. Le disque est noir, avec un liseré intérieur en or sourd placé à 7.5 % du bord. Il ne porte ni chiffre, ni initiale, ni pictogramme.

### Texte d'une pièce
Sur le fil vertical : le nom en italique (2rem), la composition en romain ivoire doux, centrés sous l'écrin, sur un fond vert forêt qui masque le fil. Sur la scène large ce bloc est réservé aux lecteurs d'écran et le cartel le remplace.

### Cartel
Scène large seulement. Au centre de la bande noire : le nom de la pièce tenue en italique ivoire, la composition dessous en ivoire doux. À chaque changement de pièce il entre en 0.55s par un fondu et une montée de 0.9svh.

### Libellé à trait (familles, défilement automatique)
Un libellé en capitales or clair, précédé d'un trait. Sur la scène large le trait porte l'état :
- au repos : court (1.5rem), pointillé, or sourd ;
- au survol : le pointillé devient plein ;
- en cours (`aria-current` pour la famille de la pièce tenue, `aria-pressed='true'` pour le défilement automatique) : long (3.375rem), plein, or. La largeur change en 0.45s.

Le texte du libellé ne change ni de couleur ni de graisse. Sur le fil vertical, les familles sont de simples ancres centrées entre deux traits pleins de 1.75rem, sans état, avec une hauteur tactile de 2.75rem. Le bouton de défilement automatique n'existe pas sur le fil vertical.

### Bandeau de famille
Fil vertical seulement. Le nom de la famille en capitales or sur une bande noire pleine largeur (padding 1rem), collante en haut de l'écran pendant toute la famille.

### Compte
Scène large seulement. Le rang de la pièce tenue sur le total, en chiffres Bodoni tabulaires or clair, en bas à droite de la bande.

### Minuit
La clôture. Fond noir, le vœu en italique ivoire, puis le millésime en or plein.

### Focus
Un contour en or clair à l'épaisseur `--trait`, décalé de 6px. Aucun fond, aucun halo.

### Mouvement
- Le défilement fait glisser le fil. À l'arrêt, la pièce la plus proche dans le sens du geste vient se poser au centre (après 160ms de repos).
- Un clic sur une pièce, une famille ou une touche fléchée y conduit par une glissade de 700 à 2400ms selon la distance, avec une décélération forte en fin de course.
- Le mode écran (`?ecran` ou le bouton) tient chaque pièce 7 secondes, passe par la section de minuit, puis revient à la première pièce sans rembobiner le fil.
- Avec `prefers-reduced-motion: reduce`, les glissades deviennent des sauts, le cartel n'est plus animé et les traits changent sans transition.

## Do's and Don'ts

### Do:
- **Do** garder les trois couleurs de l'hôte : `--foret` en fond, `--noir` en second, les ors en trait et en libellé.
- **Do** dire l'état par la forme du trait : court et pointillé au repos, long et plein en cours.
- **Do** distinguer la pièce tenue par sa taille seule.
- **Do** tracer tous les traits à l'épaisseur `--trait`.
- **Do** écrire les libellés courts en Julius Sans One capitales (0.22em d'espacement) et tout le reste en Bodoni Moda.
- **Do** laisser le millésime en contour sur le parcours et le passer en or plein dans la section de minuit seulement.
- **Do** montrer un écrin vide (disque noir, liseré intérieur or sourd) quand une pièce n'a pas de photo.
- **Do** appliquer la scène large à `(min-width: 60rem) and (min-aspect-ratio: 4/3)` et le fil vertical partout ailleurs.
- **Do** dimensionner la scène large en `svh` et `vw` pour qu'elle se lise à trois mètres.

### Don't:
- **Don't** utiliser d'effet 3D ni de skeuomorphisme : pas d'ombre, de halo, de flou, de texture, de perspective, ni de dégradé utilisé comme modelé.
- **Don't** signaler un état par un changement de couleur du texte.
- **Don't** baisser l'opacité des pièces voisines pour faire ressortir la pièce tenue.
- **Don't** composer une phrase en capitales espacées.
- **Don't** écrire un mot en `--or-sourd`.
- **Don't** remplir une surface en or, hors le millésime de minuit.
- **Don't** arrondir les angles d'une bande ou d'un bloc : seuls les écrins sont ronds.
- **Don't** mettre un chiffre, une initiale ou un pictogramme dans un écrin vide.
- **Don't** ajouter une graisse : tout est à 400.
- **Don't** revenir à la carte festive noir et or, avec photos encadrées et paillettes.
