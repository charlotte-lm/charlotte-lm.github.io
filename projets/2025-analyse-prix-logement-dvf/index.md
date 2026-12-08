---
title: "Marchés immobiliers à l'échelle des Iris et lissage spatial"
description: "Prix des logements (DVF) et typologie des marchés à Paris Petite couronne et à Plaine Commune"
date: "2025-11-07"
image: 2025-analyse-prix-logement-dvf-apercu.webp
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
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="2025-analyse-prix-logement-dvf-01.webp" class="d-block w-100" alt="Prix moyen au m² par Iris, Paris et Petite Couronne">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-02.webp" class="d-block w-100" alt="Nombre de mutations par Iris, Paris et Petite Couronne">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-06.webp" class="d-block w-100" alt="Prix moyen au m² (lissage spatial), Paris et Petite Couronne">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-07.webp" class="d-block w-100" alt="Sous-marchés immobiliers par Iris (analyse CAH), par Iris, Paris et Petite Couronne">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-08.webp" class="d-block w-100" alt="Sous-marchés immobiliers par Iris(analyse CAH), Paris et Petite Couronne - Détail des classes">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-09.webp" class="d-block w-100" alt="Prix moyen au m² (lissage spatial), Plaine commune">
    </div>
    <div class="carousel-item">
      <img src="2025-analyse-prix-logement-dvf-10.webp" class="d-block w-100" alt="Prix moyen au m² par année (lissage spatial), Plaine commune">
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

**Cadre** : travail réalisé dans le cadre du master SIGAT, à partir de scripts de Florent Demoraes et Boris Mericskay

**Objectifs** : Ce projet vise à explorer la géographie des prix et des volumes de transactions immobilières résidentielles à Paris et en petite couronne entre 2014 et 2024, d'identifier des sous-marchés par classification, puis d'analyser l'évolution des prix sur Plaine Commune (en euros au m² et en équivalent Smic horaire).

**Périmètre** : Ventes simples de maisons et d'appartements issues des données DVF géolocalisées (2014-2024) dans Paris et la petite couronne (`75`, `92`, `93`, `94`), après filtrage des valeurs extrêmes (prix, surface et prix au m²), avec un focus sur l'EPCI de Plaine Commune.

**Sources** :

- DGFiP / Etalab (`data.gouv.fr`), Demandes de Valeurs Foncières géolocalisées (2014-2024)
- Insee, Code Officiel Géographique, typologie communale et évolution annuelle du Smic horaire brut (2014-2024)
- IGN, communes, contours Iris et feuilles cadastrales via flux WFS (`happign`, Lambert-93 / EPSG:2154)

### Workflow

#### Préparation des données

- Import parallélisé des fichiers DVF, filtrage sur les départements de Paris et de petite couronne et sélection des ventes simples de maisons et d'appartements (`data.table`, `future.apply`, `tidyverse`)
- Élimination des doublons, mutations multiventes et valeurs aberrantes de prix, de surface et de prix au m², puis enrichissement avec les référentiels Insee pour exporter `dvf-selection.csv`

#### Exploration spatiale, typologie et lissage

- Reprojection des mutations en Lambert-93 (`EPSG:2154`), agrégation des prix moyens au m² et du volume de mutations par Iris et par section cadastrale, et cartographie thématique (`sf`, `mapsf`)
- Mesure de l'autocorrélation spatiale (indice de Moran via `spdep`), production de surfaces continues lissées (`spatstat`, `terra`) et classification ascendante hiérarchique des Iris en cinq sous-marchés (`cluster`)
- Analyse temporelle sur Plaine Commune (2015-2024) par lissage des prix au m² des appartements et conversion en nombre d'heures de Smic horaire (`openxlsx`)

### En savoir plus

- [Consulter les scripts sur GitHub](https://github.com/charlotte-lm/2025-analyse-prix-logement-dvf)
- Résultats html : [Préparation des données](https://charlotte-lm.github.io/2025-analyse-prix-logement-dvf/ScriptDVF1.html){target="_blank"} · [Analyse](https://charlotte-lm.github.io/2025-analyse-prix-logement-dvf/ScriptDVF4.html){target="_blank"}