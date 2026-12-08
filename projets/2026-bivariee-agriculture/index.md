---
title: "Dynamiques agricoles : emplois et production"
description: "Analyse bivariée des données communales du recensement agricole 2020 (PBS et ETP)"
date: "2026-01-02"
image: 2026-bivariee-agriculture-apercu.webp
categories: [QGIS, Statistiques]
---

<!-- Carrousel -->

```{=html}
<div id="carouselProjet" class="carousel carousel-dark slide" data-bs-ride="false" data-bs-wrap="false">
<div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="0" class="active" aria-current="true" aria-label="img0"></button>
    <button type="button" data-bs-target="#carouselProjet" data-bs-slide-to="1" aria-label="img1"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="2026-bivariee-agriculture-01.webp" class="d-block w-100" alt="Présentation de l'Atlas">
    </div>
    <div class="carousel-item">
      <img src="2026-bivariee-agriculture-02.webp" class="d-block w-100" alt="Montpellier">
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

**Objectifs** : Ce projet vise à qualifier le dynamisme de l'économie agricole sur le territoire hexagonal et à étudier le lien entre capacité de production et emploi agricole à l'échelle communale.

**Périmètre** : Communes de France métropolitaine ayant une activité agricole (33 129 communes étudiées pour l'analyse de distribution, dont 96 % concentrées sous 10 millions d'euros de PBS et 100 ETP), à partir des données du recensement agricole 2020.

**Sources** :  
- Agreste, Recensement agricole 2020 (production brute standardisée en euros et équivalents temps plein)
- Agreste, Classification des exploitations agricoles (orientation technico-économique et catégories de PBS)
- IGN, Admin Express et EuroGeographics / EuroGlobalMap (référentiels géographiques et fonds de carte)

### Workflow

#### Analyse statistique et discrétisation

- Étude des distributions de la production brute standardisée (PBS) et du nombre d'équivalents temps plein (ETP) sur les communes agricoles via histogrammes et nuages de points
- Définition de trois classes de PBS (seuils à 1 000 000 € et 3 000 000 €) et calage des classes d'ETP (seuils à 10 et 30 ETP) en cohérence avec la moyenne nationale d'environ 97 000 € de PBS par ETP
- Exploration des disparités selon l'orientation technico-économique (Otex) à l'aide de régressions linéaires sur les nuages de points

#### Cartographie bivariée et restitution

- Construction d'une matrice bivariée croisant la capacité de production (PBS) et l'emploi agricole (ETP)
- Réalisation de la carte communale et des graphiques d'appui illustrant les contrastes spatiaux, notamment la concentration à fort dynamisme dans l'ouest et les nuances selon les orientations agricoles