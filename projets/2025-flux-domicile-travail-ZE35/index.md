---
title: "Flux domicile-travail : attractivité des zones d'emploi"
description: "Analyse des flux entrants, de l'ouverture des zones d'emploi d'Ille-et-Vilaine et des distances domicile-travail"
date: "2025-02-28"
image: flux-domicile-travail-ZE35-apercu.webp
categories: [R, QGIS, Infographie]
---

![Cartographie issue de l'analyse des flux domicile-travail en Ille-et-Vilaine](flux-domicile-travail-ZE35.webp)



### Contexte

**Cadre** : travail réalisé dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à mesurer l'ouverture et l'aire d'attraction externe des cinq zones d'emploi (ZE) d'Ille-et-Vilaine (Rennes, Saint-Malo, Vitré, Fougères et Redon) : évaluer la part des emplois locaux occupée par des actifs résidant dans une autre ZE, identifier leurs communes d'origine et estimer les distances parcourues.

**Périmètre** : Actifs occupés de 15 ans et plus travaillant dans une zone d'emploi d'Ille-et-Vilaine et résidant dans une autre zone d'emploi (recensement Insee 2020).

**Sources** :   

- Insee, base des flux de mobilité domicile-lieu de travail (recensement 2020) et zonage en zones d'emploi 2020
- IGN, centroïdes des communes 2020 (`p-com2020`, projection Lambert-93 / EPSG:2154)

### Workflow

#### Préparation et calcul des distances

- Nettoyage des tables Insee, harmonisation des codes communes et jointure avec le référentiel des zones d'emploi 2020 (`dplyr`, `tidyr`)
- Agrégation des flux entrants par zone d'emploi de destination et calcul de la part d'actifs résidant hors-ZE
- Jointure spatiale avec les centroïdes communaux de l'IGN (`sf`) et calcul des distances euclidiennes inter-communales en Lambert-93
- Calcul des distances moyennes et médianes pondérées par les effectifs d'actifs pour chaque zone d'emploi (`spatstat.geom`)

#### Cartographie et mise en page

- Représentation des flux entrants supérieurs à 300 actifs sous forme d'arcs proportionnels différenciés par couleur selon la ZE de destination, croisés avec le volume d'actifs externes accueillis par commune et les axes routiers structurants (`QGIS`)
- Mise en page infographique et intégration d'encarts statistiques comparant, pour chaque ZE, le volume total d'emplois, la part d'actifs externes et l'écart entre distance moyenne et distance médiane (`Illustrator`)

### En savoir plus

- [Consulter les scripts sur GitHub](https://github.com/charlotte-lm/2025-flux-domicile-travail-ze35)