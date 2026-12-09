# Studio Lumière — site vitrine

> Ce dépôt contient aussi le site book de Marwan Labhilil, dans le dossier
> [`marwan-labhilil/`](marwan-labhilil/README.md).

Site vitrine pour un studio créatif : sites vitrines et boutiques en ligne, cartes de visite et flyers,
vidéos promotionnelles, reportages photo et vidéo de mariage.

Site statique (HTML, CSS, JavaScript) sans dépendance ni étape de compilation. Les polices sont
hébergées dans `assets/fonts/`, il n'y a donc aucun appel à Google Fonts.

## Pages

| Fichier                  | Contenu                                                                  |
|--------------------------|--------------------------------------------------------------------------|
| `index.html`             | Accueil : héros « lecteur vidéo », services, réalisations, showreel, avis |
| `services.html`          | Détail et tarifs : sites, boutiques, print, vidéo, questions fréquentes   |
| `mariage.html`           | Déroulé de la journée, galerie, 3 packs, options, questions               |
| `contact.html`           | Formulaire de devis (champs mariage affichés si besoin)                   |
| `mentions-legales.html`  | Modèle de mentions légales à compléter                                    |

## Aperçu local

```bash
python3 -m http.server 8000   # puis http://localhost:8000
```

## Avant la mise en ligne

Tout ce qui suit est du contenu d'exemple à remplacer :

- **Nom « Studio Lumière », téléphone, e-mail, WhatsApp** : dans chaque page HTML, et `CONTACT_EMAIL` en haut de `assets/js/main.js`.
- **Tarifs** : `services.html` et `mariage.html`.
- **Réalisations, avis clients, noms de clients** : ce sont des exemples inventés. Remplacez-les par vos vrais projets et de vrais avis.
- **Photos** : images d'illustration Unsplash. Mettez vos photos dans `assets/images/` et changez les `src`.
- **Vidéos** : voir `assets/videos/README.md`. Tant qu'elles sont absentes, le site affiche des photos.
- **Mentions légales** : compléter les éléments entre crochets.

## Formulaire de devis

Par défaut, le formulaire ouvre la messagerie du visiteur avec la demande déjà rédigée.
Pour recevoir les demandes directement, créez un formulaire sur [Formspree](https://formspree.io),
ajoutez `action="https://formspree.io/f/VOTRE_ID" method="POST"` sur la balise `<form id="quoteForm">`,
et retirez `e.preventDefault()` ainsi que la construction du lien `mailto:` dans `assets/js/main.js`.

Les liens peuvent pré-remplir le formulaire : `contact.html?projet=Mariage&pack=Prestige`.

## Couleurs et polices

Variables en haut de `assets/css/main.css` :

| Variable   | Valeur    | Usage                                  |
|------------|-----------|----------------------------------------|
| `--fix`    | `#0f2a2e` | sections sombres (bleu-vert de fixateur) |
| `--paper`  | `#ecede7` | fond clair (papier photo)              |
| `--ink`    | `#1e2326` | texte                                  |
| `--safe`   | `#ee6a3f` | boutons et actions (lumière inactinique) |

Titres en Big Shoulders Display, texte en Instrument Sans (licence SIL Open Font License).

## Mise en ligne

Hébergement gratuit possible sur GitHub Pages, Netlify ou Vercel : publiez le dossier tel quel.
