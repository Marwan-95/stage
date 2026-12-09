# Site book de Marwan Labhilil

Site d'une seule page pour les directeurs de casting, réalisateurs et agents :
bande démo, fiche technique (mensurations), photos, parcours classé par type de travail,
réalisation, voix off et contact.

Site statique (HTML, CSS, JavaScript), sans compilation. Les polices sont dans `assets/fonts/`
(aucun appel à Google Fonts), et la vidéo YouTube ne se charge qu'au clic.

## Fichiers

| Fichier                                 | Contenu                                         |
|-----------------------------------------|-------------------------------------------------|
| `index.html`                            | Tout le texte du site                           |
| `assets/css/site.css`                   | Mise en page et couleurs                        |
| `assets/js/site.js`                     | Lecteur vidéo, agrandissement des photos        |
| `assets/img/`                           | Photos (portrait, en pied, profil) et image de partage |
| `assets/docs/CV-Marwan-Labhilil-2026.pdf` | CV téléchargeable                             |

## Aperçu sur ton ordinateur

```bash
cd marwan-labhilil
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Ajouter une expérience

Dans `index.html`, section « Parcours », copie un bloc `<li class="cr">` dans la bonne catégorie
et change la date, le titre, la description et le rôle :

```html
<li class="cr">
  <p class="cr-date">Mars 2027</p>
  <div class="cr-main">
    <h4>Titre du projet</h4>
    <p>Court-métrage réalisé par …</p>
  </div>
  <p class="cr-role">Rôle</p>
</li>
```

Pense à mettre à jour le chiffre dans les étiquettes en haut du parcours (`Acteur <b>2</b>`, etc.).

Chaque type de travail a sa couleur de ruban : `c-role` (acteur, jaune), `c-fig` (figuration, orange),
`c-sil` (silhouette, blanc), `c-pub` (publicité, rose), `c-tv` (télévision, bleu), `c-web` (web, vert),
`c-theatre` (théâtre, violet), `c-real` (réalisation, rouge), `c-voix` (voix off, turquoise).
Pour créer une catégorie « Silhouette » à part, copie une `<section class="cat …">` entière et donne-lui
la classe `c-sil`.

## Changer une photo

Photos actuelles : `portrait`, `en-pied`, `profil` (fond gris), `blanc-face`, `blanc-sourire`,
`blanc-profil`, `blanc-en-pied` (fond blanc), `plateau` (tournage, noir et blanc) et `naturel`.
Les photos fond blanc, plateau et naturel ont été recadrées et corrigées (lumière, couleurs, netteté),
sans retouche du visage.

Remplace les fichiers de `assets/img/` en gardant les mêmes noms (format WebP, 1086 × 1448 px pour
la grande version, 600 × 800 px pour la version `-600`). Pour convertir une photo :

```bash
python3 -c "from PIL import Image; im=Image.open('photo.jpg').convert('RGB'); im.resize((1086,1448)).save('portrait.webp', quality=80); im.resize((600,800)).save('portrait-600.webp', quality=80)"
```

## Mise en ligne

Le site est publié sur Netlify : **https://marwanlabhilil.netlify.app** (projet `marwanlabhilil`).

Pour le mettre à jour : dans Netlify, onglet **Deploys**, glisser le dossier du site (celui qui contient
`index.html`) dans la zone de dépôt. L'adresse ne change pas.

`robots.txt` et `sitemap.xml` indiquent à Google la page et les photos à référencer. Si l'adresse change
un jour (nom de domaine personnel), remplacer `https://marwanlabhilil.netlify.app` dans `index.html`, `robots.txt` et `sitemap.xml`.

`google9b40a4b95367cd8f.html` prouve à Google Search Console que le site appartient à Marwan. Il doit rester
à la racine, à côté de `index.html` (pas dans `assets`), sinon la propriété n'est plus validée.
