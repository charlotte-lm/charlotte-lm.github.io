---
title: "Anamorphose démographique et&nbsp;investissements"
description: "Cartogramme des entrées nettes d'IDE en part de PIB en Afrique et déformation des surfaces par la population (2022)"
date: "2025-09-26"
image: 2025-cartogramme-investissements-afrique-apercu.webp
categories: [QGIS]
---

![Cartogramme des investissements directs étrangers en Afrique en 2022 selon la population](2025-cartogramme-investissements-afrique.webp)

### Contexte

**Cadre** : travail réalisé en binôme (avec Lucile Maître) dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à représenter les inégalités d'attractivité des investissements directs étrangers (IDE) en Afrique en 2022, en croisant le poids des entrées nettes d'IDE dans le PIB avec la taille démographique de chaque pays par anamorphose.

**Périmètre** : États et territoires d'Afrique à l'échelle nationale (51 entités représentées, année 2022, avec traitement spécifique de certaines situations de données manquantes ou de statut territorial).

**Sources** :

- Banque mondiale, entrées nettes d'IDE (% du PIB) et population totale (2022)
- Natural Earth, couche vectorielle au 1:110m
- Jacques Leclerc (université de Laval) et Horndiplomat, compléments de population pour le Sahara occidental et le Somaliland

### Workflow

#### Préparation des données et anamorphose

- Collecte et structuration des indicateurs démographiques et d'IDE à l'échelle des pays africains, avec reprojection de la couche Natural Earth en `ESRI:102022` (*Africa Albers Equal Area Conic*)
- Génération du cartogramme déformant les surfaces selon la population avec `ScapeToad` (algorithme de Gastner-Newman) et vérification de la qualité géométrique via le rapport d'erreur

#### Discrétisation et mise en page cartographique

- Analyse de la distribution statistique des taux d'IDE (% du PIB) et définition de six classes de valeurs (de flux négatifs à plus de 10 % du PIB), complétées par une modalité sans données
- Composition de la carte sous `QGIS` en associant le rendu en anamorphose et la palette de couleurs des taux d'IDE