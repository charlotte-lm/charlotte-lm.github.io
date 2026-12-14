# Portfolio SIG & Cartographie

Code source du portfolio de cartographie et de projets SIG, généré avec [Quarto](https://quarto.org/) et hébergé via GitHub Pages. 
url et nom du dépôt: `charlotte-lm.github.io`


## Structure

```text
.
├── _quarto.yml         # Configuration globale du site et de la barre de navigation
├── custom.scss         # Surcharges de styles (typographie, couleurs, barre de catégories)
├── index.qmd           # Page d'accueil (grille des projets + menu des catégories)
├── a-propos.md         # Présentation du parcours et des compétences
├── documents/          # Documents téléchargeables (CV, versions HD)
├── img/                # Visuels globaux du site (bannière, photo de profil)
└── projets/            # Répertoire des projets (un sous-dossier par projet)
    └── index.qmd       # Vue filtrable par catégorie (contient le script d'état actif)
```

## Règles éditoriales et graphiques

### Images
Format `.webp`

Deux versions des images, version affichage principal à privilégier
- Aperçu : 1200 px de large / 120 dpi / qualité 80 / 250 ko max
- Affichage principal  : 2000 px de large / 200 dpi	qualité 85 / 600 ko max

### Charte graphique

**Couleurs**  
- Couleur principale : #12664f (vert canard)
- Couleur bis : #01295f (bleu foncé)

**Polices**  
- League Spartan : <https://fonts.google.com/specimen/League+Spartan?preview.script=Latn>  
- Montserrat : <https://fonts.google.com/specimen/Montserrat>  

**Titres**  
- Titre des pages "Projets" et "À propos" : classe `text-primary-custom` créée
- Titre des pages fiches projets = h1
- Titre h2 jamais utilisé
- Titre h3 est accompagné de l'icône Bootstrap `arrow-right`

**Icones**
- Flèche h3 : `<i class="bi bi-arrow-right" aria-hidden="true" style="color: var(--bs-primary);"></i>`  
- Projets : `<i class="bi bi-globe-americas"></i>`
- À propos : `<i class="bi bi-person-bounding-box"></i>` 
- GitHub : `<i class="bi bi-github"></i>`
- LinkedIn : `<i class="bi bi-linkedin"></i>` 
- "Tous les projets" actif : `<i class="bi bi-house-fill"></i>`
- "Tous les projets" inactif : `<i class="bi bi-house"></i>`
- Mail : `<i class="bi bi-envelope-fill"></i>`
- CV  : `<i class="bi bi-postcard-fill"></i>`


## Personnalisations

**Ordre manuel des projets dans la home**  
Ordre défini dans index.qmd

**Titres personnalisés** (voir charte graphique)
- titres de pages ("Projets" et "À propos") : classe .text-primary-custom
- titre h3 avec flèche


**Menu manuel vers les catégories (.category-nav)** :  
- Barre de filtres est définie manuellement dans index.qmd et dans projets/index.qmd. Les chemins relatifs pointent vers projets/index.html#category=... depuis la racine, et vers index.html#category=... depuis projets/.  
- Catégorie active mise en évidence via un script JS en bas de projets/index.qmd (lit l'ancre #category= de l'URL pour appliquer la classe personnalisée `.is-active-category`).


**Page "À propos"**  
- Classe interne `.img-profil` pour gérer l'emplacement de l'image de profil. Style défini en fin de page.
- Liens "En savoir plus" avec style manuel
- Classe interne `.contact-links` pour la mise en forme du bloc contact (liens non soulignés)

## TO DO

- ajouter projets gendarmerie, Département du Finistère, SNCF Réseaux
- ajouter légendes images si manquantes