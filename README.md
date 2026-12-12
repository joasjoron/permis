# 🚦 Code Permis

Application mobile pour réviser le **code de la route français** (épreuve théorique générale, ETG).
C'est une **PWA** (Progressive Web App) : elle s'installe sur l'écran d'accueil d'un téléphone Android ou iPhone, fonctionne **hors connexion**, et s'héberge gratuitement avec **GitHub Pages**. Aucune dépendance, aucune compilation.

## ✨ Fonctionnalités

- **Examen blanc** : 40 questions tirées des 10 thèmes officiels, 20 secondes par question, seuil de 35/40, correction détaillée de chaque question à la fin, score par thème.
- **Révision par thème** : explication immédiate après chaque réponse (bonne ou mauvaise).
- **Série rapide** (10 questions) et **Mes erreurs** (revoir uniquement les questions ratées).
- **QCM à réponses multiples**, comme le vrai examen (A, B, C, D, une ou plusieurs bonnes réponses).
- **Cours complets** : l'examen et l'inscription, chiffres clés (vitesses, alcool, distances, numéros d'urgence, sanctions) et une fiche pour chacun des 10 thèmes.
- **Panneaux** : galerie de cartes animées à retourner, avec la signification de chaque panneau.
- **Suivi des progrès** : maîtrise par thème, historique des examens blancs, meilleur score.
- **Animations** : route et voiture animées sur l'accueil, feu tricolore, panneaux qui apparaissent, scènes animées dans les questions (pluie, brouillard, neige, nuit, feux, passage piétons, giratoire), chronomètre circulaire, jauge de score, confettis, vibrations, transitions entre questions.
- Thème clair / sombre, progression sauvegardée sur le téléphone (localStorage).

## 📁 Structure

```
index.html              Page unique de l'application
manifest.webmanifest    Infos d'installation (nom, icônes, couleurs)
sw.js                   Service worker (mode hors ligne)
style.css               Styles et animations
signs.js                Panneaux et scènes dessinés en SVG
questions.js            Banque de questions (avec explications)
course.js               Contenu des cours
app.js                  Logique : navigation, quiz, examen, statistiques
icon*.png / icon.svg    Icônes de l'application
```

Tous les fichiers sont à la racine (aucun dossier) : on peut tous les envoyer d'un coup avec « Add file → Upload files » sur GitHub.

## 🚀 Mettre l'application en ligne avec GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `code-permis`).
2. Envoie les fichiers :
   ```bash
   git init
   git add .
   git commit -m "Première version de Code Permis"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/code-permis.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Au bout d'une minute, l'app est en ligne sur `https://TON-PSEUDO.github.io/code-permis/`.

## 📱 Installer sur le téléphone

- **Android (Chrome)** : ouvre le lien, menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »).
- **iPhone (Safari)** : ouvre le lien, bouton **Partager** → **Sur l'écran d'accueil**.

L'app s'ouvre alors en plein écran, comme une application native, et fonctionne sans Internet après la première ouverture.

## 🧪 Tester en local

Le service worker a besoin d'un serveur (pas d'ouverture directe du fichier) :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## ➕ Ajouter des questions

Dans `questions.js`, ajoute un objet au tableau `QUESTIONS` :

```js
{ t: "L",                          // thème : L C R U D P A M S E
  m: { sign: "stop" },             // optionnel : panneau (voir signs.js) ou { scene: "rain" }
  q: "Texte de la question",
  c: ["Réponse A", "Réponse B", "Réponse C"],
  a: [0, 2],                       // index des bonnes réponses (0 = A)
  e: "Explication affichée après la réponse." },
```

Scènes disponibles : `rain`, `fog`, `night`, `snow`, `light:rouge`, `light:orange`, `light:orange-clignotant`, `light:vert`, `crosswalk`, `highway`, `roundabout`, `accident`, `cyclist`.

Après une modification, change la constante `VERSION` dans `sw.js` pour que les téléphones récupèrent la nouvelle version.

## 📦 Aller plus loin : une vraie app Android (APK)

Tu peux emballer cette PWA dans une application Android avec [PWABuilder](https://www.pwabuilder.com) (en donnant l'URL GitHub Pages) ou avec [Capacitor](https://capacitorjs.com).

## ⚠️ Avertissement

Les questions sont rédigées à partir des règles du code de la route en vigueur fin 2026, mais ce ne sont **pas les questions officielles** de l'examen. Vérifie toujours les règles sur [service-public.fr](https://www.service-public.fr) et [securite-routiere.gouv.fr](https://www.securite-routiere.gouv.fr).

## 📄 Licence

MIT – libre de réutiliser et modifier.
