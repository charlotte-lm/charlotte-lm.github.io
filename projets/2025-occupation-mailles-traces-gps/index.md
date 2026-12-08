---
title: "Analyse de traces GPS dans le cadre d'un jeu urbain"
description: "Traitement SQLite sous QGIS de traces GPS pour comparer l'occupation sur une grille"
date: "2025-04-02"
image: 2025-occupation-mailles-traces-gps-apercu.webp
categories: [SQL, QGIS]
---

![Cartographie](2025-occupation-mailles-traces-gps.webp)

### Contexte

**Cadre** : travail réalisé en groupe dans le cadre du master SIGAT (scripts SQL revus a posteriori avec l'aide d'une IA générative)

**Objectifs et règles du jeu** : Ce projet vise à évaluer la présence et l'occupation des équipes (`groupA` à `groupD`) sur chaque maille (`GRID_ID`) à partir de traces GPS enregistrées le 25/03/2025 entre 15h00 et 15h30, afin de comparer deux critères de gain par maille :

- **Critère du dernier passage** : la maille revient à l'équipe ayant enregistré le passage valide le plus récent, puis les mailles gagnées sont comptées par équipe.
- **Critère de la durée cumulée** : la maille revient à l'équipe ayant cumulé le plus de temps de présence, puis les mailles gagnées sont comptées par équipe.
- **Règles de validité** : seuls les points situés dans le créneau de jeu, rattachés à une maille (`GRID_ID`) et hors zones exclues (bâtiments `bat_id`, chantiers `nom`) sont retenus.

**Périmètre** : Traces GPS des équipes `groupA` à `groupD` (capteurs standards et Garmin) projetées sur la grille hexagonale (`GRID_ID`) durant le créneau de 30 minutes.

**Sources** :  
- Traces GPS relevées par les équipes (versions standard et Garmin)
- Couches de référence spatiale : grille (`GRID_ID`), bâtiments (`bat_id`) et chantiers (`nom`) exploitées sous QGIS (DB Manager / SQLite)

### Workflow

#### Préparation et filtrage des traces

- Rassemblement des tables de traces (`groupA` à `groupD`, capteurs standards et Garmin) avec homogénéisation de l'horodatage (`datetime` / `time`)
- Filtrage sur la date et le créneau horaire du jeu, exclusion des points hors grille, dans un bâtiment ou sur un chantier, et tri chronologique par source (`ROW_NUMBER()`)

#### Calcul des critères et limites

- Identification du dernier passage par maille (`ROW_NUMBER() OVER (PARTITION BY GRID_ID ORDER BY horodatage DESC)`) et décompte des mailles remportées par équipe
- Calcul des écarts temporels entre points successifs (`julianday`, avec 1 seconde par défaut sans point suivant), cumul par maille et par équipe, puis classement des durées maximales et comptage par équipe
- **Limites** : sensibilité aux pertes de signal, à l'échantillonnage irrégulier ; absence d'interpolation entre points ;  traitement séparé des sources (`source, horodatage`) ; pas d'arbitrage des ex æquo par `ROW_NUMBER()` ;coexistence éventuelle de valeurs `NULL` et de chaînes vides (`''`)

### En savoir plus

- [Consulter les scripts sur GitHub](https://github.com/     )