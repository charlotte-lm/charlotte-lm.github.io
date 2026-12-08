---
title: "Population par bâtiment : ventilation et cartographie"
description: "Ventilation de la population des Iris vers les bâtiments et représentation cartographique à Brest"
date: "2025-03-09"
image: 2025-ventilation-batiments-brest-apercu.webp
categories: [QGIS]
---

![Carte de la population estimée par bâtiment à Brest](2025-ventilation-batiments-brest.webp)


### Contexte

**Cadre** : travail réalisé dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à estimer la population à l'échelle fine du bâtiment par ventilation des effectifs des Iris selon la surface plancher, puis à mettre en valeur ces résultats dans des cartes lisibles et comparatives.

**Périmètre** : Traitement des données des Iris et de bâti sur Brest, calcul de la surface plancher des bâtiments (à partir du nombre d'étages ou de la hauteur), ventilation de la population et réalisation de cartes thématiques (dont l'analyse de la population dans un rayon de 500 m).

**Sources** :  
- Insee, Revenus, pauvreté et niveau de vie en 2021 (Iris) 
- IGN, BD TOPO (bâti, nombre d'étages ou hauteur)

### Workflow

#### Ventilation de la population à l'échelle du bâtiment

- Préparation et croisement des données démographiques (Iris, Insee) et des données du bâti (IGN) sur le périmètre de Brest
- Estimation de la surface plancher des bâtiments à partir du nombre d'étages ou de la hauteur afin de pondérer la répartition des habitants
- Ventilation des effectifs des Iris vers les bâtiments résidentiels selon la surface plancher calculée

#### Cartographie

- Cartographie présentant la population estimée par bâtiment 
- Cartographie le cumul de population dans un rayon de 500 m