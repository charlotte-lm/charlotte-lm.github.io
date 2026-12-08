---
title: "Mobilités : intervalles moyens entre dessertes"
description: "Indicateur d'offre théorique en heure de pointe à partir de données GTFS"
date: "2026-01-09"
image: 2025-analyse-gtfs-rennes-apercu.webp
categories: [R, QGIS]
---

![Cartographie - Intervalle moyen par arrêt en heure de pointe](2025-analyse-gtfs-rennes.webp)

### Contexte

**Cadre** : travail réalisé dans le cadre du master SIGAT

**Objectifs** : Ce projet vise à caractériser le niveau de service du réseau secondaire Star (Rennes Métropole, hors métro et lignes Chronostar) aux heures de pointe, à l'échelle de l'arrêt, par l'intervalle moyen théorique entre passages d'une même ligne dans un même sens, puis à le restituer sous forme cartographique.
 
**Périmètre** : Lignes des offres Urbaine, Métropolitaine, Intercommunale et Inter-quartiers, pour le mardi 18 novembre 2025, sur les créneaux 6h30-9h30 et 15h30-19h30.
 
**Sources** :  
- Keolis Rennes, horaires théoriques du réseau Star au format GTFS, publiés sur transport.data.gouv.fr
- Audiar, Rennes Métropole et Cerema, Enquête Ménages-Déplacements 2018 (créneaux de pointe)


### Workflow

#### Préparation des données et calcul de l'indicateur
 
- Sélection des lignes, du service de la journée cible et des voyages correspondants (`dplyr`)
- Calcul de l'intervalle entre passages consécutifs de chaque ligne, sens et arrêt, sur les deux créneaux de pointe, avec un seuil minimal de passages
- Moyenne des intervalles par nom d'arrêt
 
#### Export cartographique
 
- Point moyen de chaque arrêt et tracés des lignes retenues, exportés en GeoPackage pour la cartographie sous QGIS (`sf`)


### En savoir plus

- [Consulter les scripts sur GitHub](https://github.com/charlotte-lm/2025-analyse-gtfs-rennes)

