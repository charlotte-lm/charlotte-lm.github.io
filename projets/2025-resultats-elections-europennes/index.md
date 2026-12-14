---
title: "Européennes 2024 : cartographie des résultats"
description: "Participation, dynamiques électorales depuis 2004 et croisement socio-démographique sur le scrutin 2024"
date: "2025-01-26"
image: 2025-resultats-elections-europennes-apercu.webp
categories: [QGIS, Infographie]
draft: true
---

<!-- Carrousel -->

```{=html}
<div id="electionsCarousel" class="carousel slide" data-bs-ride="false">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#electionsCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Planche 1"></button>
    <button type="button" data-bs-target="#electionsCarousel" data-bs-slide-to="1" aria-label="Planche 2"></button>
    <button type="button" data-bs-target="#electionsCarousel" data-bs-slide-to="2" aria-label="Planche 3"></button>
  </div>

  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="2025-resultats-elections-europennes-02.webp" class="d-block w-100" alt="Cartes des nuances politiques arrivées en tête par commune de 2004 à 2024">
    </div>
    <div class="carousel-item">
      <img src="2025-resultats-elections-europennes-01.webp" class="d-block w-100" alt="Carte choroplèthe du taux de participation et graphique comparatif depuis 2004">
    </div>
    <div class="carousel-item">
      <img src="2025-resultats-elections-europennes-03.webp" class="d-block w-100" alt="Carte croisant population immigrée et score du Rassemblement national">
      </div>
  </div>

  <button class="carousel-control-prev" type="button" data-bs-target="#electionsCarousel" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Précédent</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#electionsCarousel" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Suivant</span>
  </button>
</div>
```

### Contexte

**Cadre** : exercice de sémiologie graphique et de cartographie éditoriale réalisé dans le cadre du master SIGAT.

**Objectifs** : Concevoir une série de planches de type presse pour rendre lisibles les résultats des élections européennes du 9 juin 2024, en articulant choix de représentation visuelle, hiérarchie de l'information et contextualisation temporelle ou socio-démographique.

**Périmètre** : Ensemble des communes du département du Finistère, avec une mise en perspective historique sur les scrutins européens de 2004 à 2024.

**Sources** :

- Ministère de l'Intérieur (résultats électoraux par commune aux élections européennes de 2004 à 2024)
- IGN (fonds cartographiques communaux)
- Insee (données communales sur la population immigrée en 2021)

### Workflow

#### Préparation et croisement des données

- Collecte, nettoyage et jointure attributaire des résultats électoraux communaux (participation, listes arrivées en tête par nuance politique, scores par liste) et des données démographiques Insee sur le référentiel communal IGN
- Discrétisation des variables quantitatives et regroupement des nuances politiques pour assurer la comparabilité des cartes entre 2004 et 2024

#### Cartographie

- **Planche 1 (Participation)** : représentation choroplèthe en palette divergente autour de la moyenne départementale (56,8 %) et diagramme en barres empilées comparant le résultats dans le Finistère et en France sur cinq scrutins
- **Planche 2 (Dynamiques politiques)** : composition opposant la carte principale (2024) et quatre cartes secondaires (2004–2019) pour visualiser les bascules électorales
- **Planche 3 (Analyse bivariée)** : cercles proportionnels (effectifs de population immigrée) et score du Rassemblement national afin de confronter perception et répartition spatiale réelle