---
title: "Atlas de la structure résidentielle de dix unités urbaines"
description: "Typologie des carreaux Insee 200 m par ACP et classification dans dix unités urbaines"
date: "2025-10-30"
image: structure-residentielle-unites-urbaines-apercu.webp
categories: [R, Statistiques]
---

<!-- Carrousel -->

```{=html}
<div id="carouselProjet" class="carousel carousel-dark slide" data-bs-ride="false" data-bs-wrap="false">
<div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="0" class="active" aria-current="true" aria-label="img0"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="1" aria-label="img1"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="2" aria-label="img2"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="3" aria-label="img3"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="4" aria-label="img4"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="5" aria-label="img5"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="6" aria-label="img6"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="7" aria-label="img7"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="8" aria-label="img8"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="9" aria-label="img9"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="10" aria-label="img10"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="2025-structure-residentielle-unites-urbaines-01.webp" class="d-block w-100" alt="Présentation de l'Atlas">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-02.webp" class="d-block w-100" alt="Montpellier">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-03.webp" class="d-block w-100" alt="Grenoble">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-04.webp" class="d-block w-100" alt="Saint-Étienne">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-05.webp" class="d-block w-100" alt="Tours">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-06.webp" class="d-block w-100" alt="Orléans">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-07.webp" class="d-block w-100" alt="Strasbourg">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-08.webp" class="d-block w-100" alt="Rennes">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-09.webp" class="d-block w-100" alt="Metz">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-10.webp" class="d-block w-100" alt="Rouen">
    </div>
    <div class="carousel-item">
      <img src="2025-structure-residentielle-unites-urbaines-11.webp" class="d-block w-100" alt="Valenciennes">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselProjet" data-bs-slide="prev" aria-label="Précédent">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselProjet" data-bs-slide="next" aria-label="Suivant">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
  </button>
</div>
```



### Contexte

**Cadre** : travail réalisé dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à caractériser la structure résidentielle de dix unités urbaines (UU) de France métropolitaine comptant entre 290&nbsp;000 et 490&nbsp;000 habitants (Strasbourg, Montpellier, Rouen, Grenoble, Rennes, Saint-Étienne, Tours, Valenciennes, Metz et Orléans) à l'échelle fine du carroyage Insee de 200 mètres, puis à produire un atlas cartographique comparatif.

**Périmètre** : Carreaux de 200 m de l'Insee rattachés aux communes (référentiel communal 2019) des dix unités urbaines sélectionnées, en conservant les carreaux comptant au moins un ménage (`men_coll + men_mais >= 1`).

**Sources** :  
- Insee, Base des unités urbaines 2020 et données carroyées à 200 m (dispositif Filosofi)
- IGN, couche communale (`ADMINEXPRESS-COG.2019:commune`) récupérée via flux WFS avec `happign` et tuiles `CartoDB.PositronNoLabels` via `maptiles`

### Workflow

#### Préparation des données et analyse statistique

- Filtrage des unités urbaines et des communes associées (`openxlsx`, `dplyr`), et uniformisation des libellés cartographiques
- Récupération des contours communaux, sélection spatiale des carreaux par requête SQL attributaire et affectation à chaque unité urbaine par intersection spatiale (`sf`)
- Calcul d'indicateurs de structure résidentielle par carreau (part des ménages propriétaires, part en logements collectifs, part en logement social, surface moyenne par ménage)
- Analyse en composantes principales (`FactoMineR`) suivie d'une classification ascendante hiérarchique par méthode de Ward (`fastcluster`) découpée en cinq classes et réordonnée

#### Cartographie et mise en page

- Calcul d'une emprise (`bbox`) commune à l'ensemble des unités urbaines (dimension maximale avec marge) pour permettre une comparaison visuelle homogène
- Génération d'un atlas PDF multi-pages (`atlas-structure-residentielle-unites-urbaines.pdf`) comprenant une page de garde avec miniatures et une planche cartographique par unité urbaine (`mapsf`, `maptiles`)

### En savoir plus

- [Consulter les scripts sur GitHub](https://github.com/charlotte-lm/2025-structure-residentielle-unites-urbaines)