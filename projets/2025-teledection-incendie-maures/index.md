---
title: "Suivi de végétation par analyse d'images satellite"
description: "Analyse par télédétection Landsat-5 de l'impact et de la régénération végétale dans le massif des Maures après les feux de 2003"
date: "2025-04-18"
image: 2025-teledection-incendie-maures-01.webp
categories: [QGIS, Statistiques]
---

<!-- Carrousel -->

```{=html}
<div id="mauresCarousel" class="carousel slide" data-bs-ride="false">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#mauresCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Planche 1"></button>
    <button type="button" data-bs-target="#mauresCarousel" data-bs-slide-to="1" aria-label="Planche 2"></button>
    <button type="button" data-bs-target="#mauresCarousel" data-bs-slide-to="2" aria-label="Planche 3"></button>
    <button type="button" data-bs-target="#mauresCarousel" data-bs-slide-to="3" aria-label="Planche 4"></button>
  </div>

  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="2025-teledection-incendie-maures-01.webp" class="d-block w-100" alt="Vraies et fausses couleurs en juillet et septembre 2003">
      <p class="figure-caption mt-2 text-center">Compositions en vraies couleurs et fausses couleurs (proche infrarouge) en juillet et septembre 2003, avant et juste après l'incendie.</p>
    </div>
    <div class="carousel-item">
      <img src="2025-teledection-incendie-maures-02.webp" class="d-block w-100" alt="Vraies et fausses couleurs en juillet 2006 et juillet 2008">
      <p class="figure-caption mt-2 text-center">Compositions en vraies couleurs et fausses couleurs en juillet 2006 et juillet 2008 pour observer la reprise végétale.</p>
    </div>
    <div class="carousel-item">
      <img src="2025-teledection-incendie-maures-03.webp" class="d-block w-100" alt="Évolution du NDVI de 2003 à 2008">
      <p class="figure-caption mt-2 text-center">Évolution du NDVI entre juillet 2003, septembre 2003, juillet 2006 et juillet 2008 sur la zone d'étude.</p>
    </div>
    <div class="carousel-item">
      <img src="2025-teledection-incendie-maures-04.webp" class="d-block w-100" alt="Classifications K-means de 2003 à 2008">
      <p class="figure-caption mt-2 text-center">Classifications non supervisées (K-means) de juillet 2003 à juillet 2008, illustrant l'impact de l'incendie et les limites de la carte de 2008.</p>
    </div>
  </div>

  <button class="carousel-control-prev" type="button" data-bs-target="#mauresCarousel" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Précédent</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#mauresCarousel" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Suivant</span>
  </button>
</div>
```

### Contexte

**Cadre** : travail collectif réalisé dans le cadre du master SIGAT (avec Alexandre Hervé et Nathan Murté)

**Objectifs** : Ce projet vise à mesurer l'impact de l'incendie de juillet 2003 sur le couvert végétal et à observer la dynamique de régénération trois ans (2006) et cinq ans (2008) après le sinistre.

**Périmètre** : Secteur incendié à l'ouest du massif des Maures (entre Sainte-Maxime et Vidauban, Var), étudié à partir de quatre images Landsat-5 acquises en juillet et septembre 2003, juillet 2006 et juillet 2008.

**Sources** :

- USGS (EarthExplorer), images satellites Landsat-5 Collection 2 (niveau 2)
- IGN / Inventaire forestier national (*L'IF*), données et analyses sur les incendies de 2003 et la végétation forestière
- Données et ressources complémentaires : data.gouv, OpenStreetMap, INPN / Natura 2000 et publications spécialisées sur le massif des Maures

### Workflow

#### Préparation des images et indicateurs de végétation

- Assemblage des bandes spectrales en stacks, découpage sur la zone d'intérêt et réalisation de compositions en vraies et fausses couleurs sous QGIS (plugin SCP et calculatrice raster)
- Calcul du NDVI sur chaque date et mesure des écarts de NDVI entre 2003, 2006 et 2008 pour suivre les pertes et gains de végétation

#### Classification d'occupation du sol et mise en page

- Tests d'une classification supervisée par Random Forest puis mise en oeuvre d'une classification non supervisée par K-means pour comparer l'évolution des classes d'occupation du sol
- Mise en forme des cartes, histogrammes et commentaires analytiques pour restituer les apports et les limites de l'approche