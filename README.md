# Portfolio — Claudia Babette DONTSA WEMBE

Site portfolio statique pour présenter mon parcours, mes compétences et mes projets en Science des données (BUT3 VCOD, IUT Aurillac).

## Démarrage rapide

```bash
npm install
npm run dev
```

Le site est accessible sur [http://localhost:5173](http://localhost:5173).

## Commandes

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Génère le site dans `dist/` |
| `npm run preview` | Prévisualise la version de production |

## Structure du projet

```
Portfolio/
├── index.html              # Page principale
├── public/
│   ├── favicon.svg
│   ├── images/             # Photo + captures de projets
│   └── robots.txt
├── src/
│   ├── css/styles.css      # Styles
│   └── js/
│       ├── config.js       # Infos personnelles, compétences, parcours
│       ├── projects.js     # Données et visuels des projets
│       └── main.js         # Logique interactive
└── scripts/                # Utilitaires (extraction avatar, placeholders)
```

## Personnalisation

### Informations personnelles

Modifiez `src/js/config.js` pour mettre à jour :

- votre email (`email`)
- téléphone, localisation
- liens LinkedIn / GitHub
- texte de présentation

### Projets

Ajoutez ou modifiez vos projets dans `src/js/projects.js`. Pour chaque projet :

1. Placez vos captures dans `public/images/`
2. Mettez à jour le tableau `images` avec les noms de fichiers
3. Complétez `steps`, `cards` et `pills`

### Photo de profil

Votre photo est dans `public/images/avatar.jpg`. Pour la remplacer, déposez une nouvelle `avatar.jpg` dans `public/images/a-importer/` puis lancez `npm run sync-images`.

### Images de projets

1. Faites vos captures d'écran (Win + Shift + S)
2. Déposez-les dans `public/images/a-importer/` avec les noms indiqués dans `public/images/a-importer/LISEZMOI.md`
3. Lancez :

```bash
npm run sync-images
```

Le script copie les fichiers, met à jour `public/images/manifest.json` et affiche ce qui manque encore.

**Alternative** : renseignez les chemins complets dans `scripts/image-sources.json`, puis relancez `npm run sync-images`.

## Déploiement

### GitHub Pages

1. Poussez le dépôt sur GitHub
2. Exécutez `npm run build`
3. Déployez le dossier `dist/` (GitHub Actions ou branche `gh-pages`)

Exemple de workflow GitHub Actions (`.github/workflows/deploy.yml`) :

```yaml
name: Deploy portfolio
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

### Netlify / Vercel

- **Build command** : `npm run build`
- **Publish directory** : `dist`

## Licence

Usage personnel — © 2026 Claudia Babette DONTSA WEMBE
