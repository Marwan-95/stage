# Vos vidéos

Déposez ici vos vidéos au format MP4 (H.264). Le site les utilise automatiquement dès qu'elles existent ;
sinon, il affiche les photos.

| Fichier              | Emplacement                                     | Conseil                                  |
|----------------------|-------------------------------------------------|------------------------------------------|
| `hero-web.mp4`       | Accueil, plan « Sites et boutiques »            | 6 à 10 s, sans son, 1080p, moins de 5 Mo |
| `hero-print.mp4`     | Accueil, plan « Cartes et flyers »              | idem                                     |
| `hero-video.mp4`     | Accueil, plan « Vidéos promo »                  | idem                                     |
| `hero-mariage.mp4`   | Accueil, plan « Mariages »                      | idem                                     |
| `showreel.mp4`       | Accueil, section Showreel                       | 1 à 2 min, 1080p                         |

Les chapitres du showreel (00:00, 00:24, 00:48, 01:10) se règlent avec l'attribut `data-time`
dans `index.html`, en secondes.

Pour compresser une vidéo avec ffmpeg :

```bash
ffmpeg -i source.mov -vf scale=1920:-2 -c:v libx264 -crf 26 -preset slow -an -movflags +faststart hero-web.mp4
```
