# Portfolio BTS SIO SLAM – Mathis Giraud Vincelot

Site du portfolio (épreuve E5) en **HTML, CSS et JavaScript**, sans outil de construction.

## Les fichiers

| Fichier                 | Rôle                                                  | À modifier ?          |
| ----------------------- | ----------------------------------------------------- | --------------------- |
| `donnees.js`            | **Tout le contenu** : infos, CV, réalisations, stages | Oui                   |
| `index.html`            | Squelette de la page (menu, pied de page)             | Rarement              |
| `style.css`             | Apparence (couleurs dans `:root`, en haut du fichier) | Pour changer le style |
| `app.js`                | Fabrique les pages et le tableau des compétences      | Non                   |
| `images/`, `documents/` | Captures d'écran et fichiers à télécharger            | Oui                   |

Les repères jaunes **« À compléter »** du site correspondent aux `AC("…")` de `donnees.js`.

## Ajouter une réalisation

Dans `donnees.js`, copie un bloc `{ … },` de la liste `realisations`, change son `id`
(sans espaces ni accents) et son contenu. Le tableau des compétences se met à jour tout seul.

## Mettre en ligne avec GitHub Pages

1. Envoie tous ces fichiers à la racine de ton dépôt GitHub.
2. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site est en ligne après une minute à l'adresse `https://ton-pseudo.github.io/nom-du-depot/`.

Pour le tester sur ton ordinateur, ouvre simplement `index.html` dans ton navigateur.
