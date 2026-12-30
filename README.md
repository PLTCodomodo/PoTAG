# PoTAG

Application web pour gérer son potager, sans serveur applicatif ni compte. Les données personnelles restent dans le navigateur de l'appareil.

## Fonctionnalités

- **Accueil** : ce qu'il y a à faire aujourd'hui, saisie rapide, tâches à faire, journal de bord, temps passé au jardin.
- **Suivi** : semis, plantations, stock de graines et récoltes. On peut cocher, reporter ou abandonner ce qui était prévu.
- **Jardin** : plan du jardin vu du dessus (parcelles et plantes déplaçables, à l'échelle), liste des parcelles et rotation des cultures. Des alertes préviennent des mauvais voisinages ou d'un manque de place.
- **Calendrier** : périodes de semis, plantation, récolte et floraison, modifiables directement. Il inclut un calendrier lunaire.
- **Fiches de plantes** : un catalogue de plantes (légumes, fruitiers, aromatiques, médicinales, arbres…) avec culture, besoins en eau et en lumière, rusticité, compagnonnage (amis et ennemis), usages, variétés et photos. On peut modifier, dupliquer, archiver ou mettre en favori chaque fiche, et imprimer une fiche en PDF.
- **Bilan** : budget du jardin et statistiques sous forme d'infographies (dépenses, récoltes, arrosage et météo).

## Autres possibilités

- Import et export Excel des fiches.
- Sauvegarde, restauration et retour arrière.
- Installable sur téléphone et utilisable hors connexion.
- Thème clair ou sombre, photo de fond personnalisable.

## Utilisation

L'application se sert avec n'importe quel hébergement statique (GitHub Pages, par exemple). En local :

```bash
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

Il faut passer par un serveur : ouvrir `index.html` directement (`file://`) ne marche plus, car le navigateur refuse de charger `data.json` dans ce cas.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page, styles et petit chargeur |
| `data.json` | Données de base : `PL` (plantes), `FAM` (familles), `COMP` (compagnonnage), `PERP` (légumes perpétuels), `UTN` (utilité des plantes) |
| `app.js` | Code de l'application, exécuté une fois `data.json` chargé |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Installation sur téléphone et mode hors connexion |

Après une modification de `data.json` ou `app.js`, changer le numéro de version `CACHE` dans `sw.js` force la mise à jour hors connexion.
