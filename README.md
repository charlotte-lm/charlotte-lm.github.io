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
    └── _metadata.yml   # Configuration du dossier projet (navigation entre projet en tête de page)
└── scripts/            # Répertoire des scripts
    └── navigation-projets.js   # Navigation entre les différents projets
```

---

## Navigation

### Pages projets (`index.qmd` et `projets/index.qmd`)

**Ordre des fiches**  
Défini manuellement dans l'en-tête YAML

**Menu personnalisé vers les catégories (.category-nav)** :  
- Barre de filtres est définie manuellement dans index.qmd et dans projets/index.qmd. Les chemins relatifs pointent vers projets/index.html#category=... depuis la racine, et vers index.html#category=... depuis projets/.  
- Catégorie active mise en évidence via un script JS en bas de projets/index.qmd (lit l'ancre #category= de l'URL pour appliquer la classe personnalisée `.is-active-category`).

### Fiches projets
Navigation entre les projets construite en JavaScript (`scripts/navigation-projets.js`) à partir de l'ordre du listing principal, avec filet de séparation généré dynamiquement et masquage des libellés sous 480 px pour ne garder que les flèches.

---

## Thème et personnalisations (`custom.scss`)

Thème Bootstrap "cosmo" et personnalisation dans  `custom.scss`

### Couleurs
- Couleur principale : #12664f (vert)
- Couleur bis : #01295f (bleu foncé)

### Textes

**Polices**  
- League Spartan : <https://fonts.google.com/specimen/League+Spartan?preview.script=Latn>
- Montserrat : <https://fonts.google.com/specimen/Montserrat> 

**Titres**  
- `h1` : uniquement dans les fiches projets, via le paramètre `title` de l'en-tête YAML.
- `h2` : titres des pages "Projets" (`index.qmd` et `projets/index.qmd`) et "À propos",  couleur personnalisée
- `h3` : sous-titres fiches projets et page "À propos", interlignage personnalisé et habillage avec une flèche

À noter : La variable globale `$headings-font-family` est détournée pour définir la police du titre de la page dans la barre de navigation. Cela implique d'appliquer à l'ensemble des titres la variable globale `$font-family-sans-serif`.

**Bloc contact**  
Classe personnalisée `.contact-links` pour la mise en forme du bloc contact (liens non soulignés) dans la page "À propos"


---

## Images et icônes

### Format des images
Format `.webp`

Deux versions des images, version affichage principal à privilégier
- Aperçu : 1200 px de large / 120 dpi / qualité 80 / 250 ko max
- Affichage principal  : 2000 px de large / 200 dpi	qualité 85 / 600 ko max

### Icônes Bootstrap utilisées

- Projets : `<i class="bi bi-globe-americas"></i>`
- À propos : `<i class="bi bi-person-bounding-box"></i>` 
- GitHub : `<i class="bi bi-github"></i>`
- LinkedIn : `<i class="bi bi-linkedin"></i>` 
- "Tous les projets" actif : `<i class="bi bi-house-fill"></i>`
- "Tous les projets" inactif : `<i class="bi bi-house"></i>`
- Mail : `<i class="bi bi-envelope-fill"></i>`
- CV  : `<i class="bi bi-postcard-fill"></i>`
- Flèche droite h3 : `<i class="bi bi-arrow-right" aria-hidden="true" style="color: var(--bs-primary);"></i>` 
- Flèche gauche carrousel : Unicode "\f12a"
- Flèche droite carrousel : Unicode "\f134"

### Carousels

Mise en forme personnalisée du carrousel Bootstrap :
- Contrôles et indicateurs repositionnés en ligne sous le contenu du carrousel (flèches Bootstrap gauche/droite (cf [Icônes Bootstrap utilisées](#icônes-bootstrap-utilisées)), indicateurs en tirets centrés et masqués sur très petit écran).
- Légende (`.figure-caption`) ajustée avec des marges latérales et inférieures dédiées pour s'articuler avec la barre de contrôles et la bordure basse.

### Image de profil
Classe personnalisée `.img-profil` pour gérer l'emplacement de l'image de profil dans la page "À propos"

---

## TO DO

- ajouter projets gendarmerie, Département du Finistère, SNCF Réseaux
- ajouter légendes images si manquantes