---
title: "Cheptels et artificialisation des sols en Bretagne"
description: "Analyse croisée de l'artificialisation et de la taille des cheptels par commune"
date: "2024-10-29"
image: 2024-analyse-agriculture-bretagne-apercu.webp
categories: [QGIS, Infographie]
---

![Cheptels et artificialisation des sols en Bretagne : analyse et cartographie](2024-analyse-agriculture-bretagne.webp)

### Contexte

**Cadre** : travail réalisé dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à croiser la taille des cheptels (en UGBTA) et le taux d'artificialisation des sols à l'échelle communale en Bretagne, afin de mettre en perspective le poids de l'élevage face aux autres usages et dynamiques d'occupation des sols.

**Périmètre** : Communes bretonnes (1 207 communes, avec rattachement des attributs de Saint-Gérand à la commune nouvelle de Saint-Gérand-Croixanvec).

**Sources** :

- Agreste, données d'élevage (UGBTA par commune)
- Insee et OSM, données d'occupation / artificialisation des sols et repères territoriaux
- Carto, fond de carte et habillage


### Workflow

#### Préparation et jointures attributaires sous QGIS

- Structuration des tables communales, harmonisation des identifiants et jointure des indicateurs d'UGBTA et d'artificialisation des sols sur la couche des communes bretonnes sous QGIS
- Ajustement géométrique et attributaire sur la commune nouvelle de Saint-Gérand-Croixanvec à partir des entités d'origine

#### Discrétisation, cartographie et mise en page

- Définition de sept classes de taux d'artificialisation (de moins de 2 % à plus de 75 %) pour distinguer les territoires peu artificialisés et les pôles urbains, combinées à des cercles proportionnels pour les UGBTA
- Composition de la planche cartographique et ajout de graphiques d'effectifs communaux et de moyennes sur Illustrator