---
title: "IA générative, déploiement et accès aux données PostGIS"
description: "Prototype d'outil IA pour interroger une base de données spatiale"
date: "2026-10-15"
image: 2026-dev-ia-data-geo.webp
categories: [IA, Python, SQL]
---

![Capture d'écran du prototype d'application lors des tests](2026-dev-ia-data-geo.webp)


### Contexte

**Cadre** : stage de fin d'études du master SIGAT à l'Audiar (Agence d'urbanisme et de développement intercommunal de l'agglomération rennaise), en 2026.

**Objectifs** : Ce projet vise à explorer les apports et limites d'une application d'IA générative pour faciliter l'accès aux données d'une base PostgreSQL/PostGIS et l'assistance aux usages métiers (QGIS, Excel, exploration de tables), en s'appuyant sur un diagnostic des besoins.

**Périmètre** : Entretiens de diagnostic auprès des chargés d'études, comparaison de solutions et de modèles, déploiement d'un prototype Open WebUI sur serveur interne et développement d'outils Python d'interrogation et d'export.


### Workflow

#### Diagnostic, arbitrage et déploiement de la plateforme

- Entretiens avec l'ensemble des chargés d'études pour prioriser les cas d'usage et recenser les contraintes d'infrastructure, de droits et d'outils (QGIS, Excel, bases de données)
- Comparatif des solutions et des modèles, formalisation des choix dans un journal de décisions et déploiement d'Open WebUI en conteneur Docker sur serveur interne, avec raccordement aux API et authentification individuelle des utilisateurs

#### Audit PostGIS, outil Python et garde-fous

- Audit préalable de la base PostGIS pour repérer l'hétérogénéité des couches (colonnes géométriques génériques, géométries mixtes ou multi-géométries, SRID variables, volumétrie) et définir les règles de contrôle
- Conception et itérations d'un outil Python d'exploration et d'export doté d'un curseur nommé côté serveur (`psycopg`), du masquage des géométries dans les retours texte et exports CSV, et de contrôles préalables à l'export GeoPackage

#### Documentation, expérimentations et perspectives

- Structuration et versionnage de la documentation (technique, paramétrage, guides utilisateurs, kit de démarrage pour les postes et versions PDF) ainsi que du suivi des expérimentations, des scénarios de test et du changelog
- Identification des limites d'usage (risques d'erreurs SQL silencieuses, documentation inégale des tables) et des suites à étudier (consolidation du déploiement, pistes pour Excel et workflows plus autonomes)