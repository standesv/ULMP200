# Simulateur Pioneer 200 - F-JYCU - Redon (LFER)

Simulateur de vol 3D de l'ULM **Pioneer 200 immatriculé F-JYCU**, basé à l'aérodrome de **Redon / Bains-sur-Oust (LFER)**. Conçu pour s'entraîner au pilotage à la méthode **assiette / puissance (préaffichage)**.

Jouable sur **PC** (souris + clavier) et **smartphone** (tactile, plein écran). Tout tient dans un seul fichier `index.html` (three.js chargé depuis un CDN).

## Lancer

Ouvrir `index.html` dans un navigateur récent, ou le servir :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Fonctionnalités

- **Modèle de vol calé sur le préaffichage réel** : 4500 tr / −4 doigts → ~160 km/h en palier, 3900 / −1 d → ~110, etc. Le trim commande directement l'assiette visée en doigts (1 doigt = 2°).
- **Carte de préaffichage** intégrée (paliers croisière / attente / atterrissage, descente, décollage, montées, finale).
- **Cockpit fidèle** : planche F-JYCU (anémomètre, horizon + assiette en doigts, altimètre, variomètre, compte-tours Rotax avec repères de régime, COM/XPDR, GPS mobile, paramètres moteur), commandes 3D étiquetées (gaz, trim, volets, starter, parachute, frein de parc).
- **GPS vivant** : carte mobile cap-en-haut, piste 04/22, rivière, lieux nommés (LFER, Redon, Rennes, Bains-sur-Oust), zoom, flèches vers les lieux hors écran, agrandissement plein écran.
- **Décor** : bocage breton, villages (Redon, Bains-sur-Oust, Rennes), la Vilaine, aérodrome (hangars, club-house, manche à air).
- **Palonniers** avec mode **Auto** (virages coordonnés) ou **Manuel** (vent de travers et virages demandent le palonnier).
- Checklists automatiques, scénarios de pannes, débriefing d'atterrissage, son moteur / hélice / vent.
- **Tour de piste** selon la carte VAC : circuit ULM (800 ft QNH) ou avion (1200 ft QNH), débriefing noté (niveau Élève ou Confirmé), historique des vols.
- **Exercices** : finales en série, vent de travers progressif, encadrement moteur réduit, remise de gaz, décrochage, panne moteur en campagne, navigations au départ de Redon.
- **Collisions** avec les arbres, les bâtiments et l'eau, **radio** d'auto-information (119.930), vent, rafales et turbulences réglables.

## Commandes

| | PC | Mobile |
|---|---|---|
| Tangage / roulis | Manche à l'écran ou flèches | Manche tactile |
| Gaz | Maj / Ctrl ou manette | Manette GAZ |
| Palonnier | Q / E | Barre palonnier |
| Trim (assiette) | , / . | Boutons trim |
| Volets | F / G | Boutons volets |
| Vue | V | Bouton Vue |

Au manche, **vers le bas = cabrer** (convention manche).

---
Projet personnel de Stanislas de Saint-Vaulry.

## Version application / APK

L'app est aussi installable et packageable en APK Android. Voir **BUILD_APK.md** : voie PWA (APK en ligne, sans outil) ou build natif via le projet `android-app/` (Capacitor).
