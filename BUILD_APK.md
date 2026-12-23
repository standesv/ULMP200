# Obtenir l'APK du Simulateur Pioneer 200

L'app n'est pas un binaire pre-compile (elle ne peut pas l'etre dans l'environnement ou elle a ete generee, le SDK Android y est bloque). Voici deux facons simples d'obtenir un vrai `.apk`.

## Voie A - Sans rien installer (recommandee) : PWA -> PWABuilder

L'app est une PWA installable. PWABuilder genere un APK signe en ligne, dans le navigateur.

1. Activez **GitHub Pages** sur ce repo : Settings -> Pages -> Branch `main`, dossier `/root` -> Save.
   L'app sera servie sur `https://standesv.github.io/ULMP200/`
2. Ouvrez https://www.pwabuilder.com et collez cette URL.
3. Cliquez **Package For Stores** -> **Android** -> **Generate Package**.
4. Telechargez le zip : il contient l'`.apk` (et l'`.aab` pour le Play Store) + la cle de signature. Installez l'APK sur le telephone (autoriser les sources inconnues).

Sur le telephone, vous pouvez aussi simplement ouvrir l'URL dans Chrome et faire **Menu -> Ajouter a l'ecran d'accueil** : l'app s'installe et s'ouvre en plein ecran, sans APK.

## Voie B - Build natif (Android Studio / Capacitor)

Le projet Android complet est dans `android-app/` (app embarquee hors-ligne, three.js inclus).

```bash
cd android-app
npm install
npx cap sync android
# puis, soit en ligne de commande :
cd android
./gradlew assembleDebug
# APK genere dans android/app/build/outputs/apk/debug/app-debug.apk
```

Ou ouvrez le dossier `android-app/android/` dans **Android Studio** et faites **Build -> Build APK(s)**.

- appId : `bzh.dargio.p200sim`
- Nom : Simulateur P200
- Pour une version signee / Play Store : `./gradlew assembleRelease` avec votre keystore.

Il vous faut le SDK Android (installe automatiquement par Android Studio).
