# Importer vos captures ici

Déposez vos fichiers **avec exactement ces noms** (PNG ou JPG recommandé).

**Oui, ça marche aussi depuis un rapport PDF ou un PowerPoint :**
- **PowerPoint** : Fichier → Enregistrer sous → PNG, ou capture d'écran d'une slide (Win + Shift + S)
- **PDF** : ouvrez le rapport, zoomez sur la figure, capture d'écran
- **Power BI** : Exporter → PNG depuis le dashboard

| Fichier | Projet | Quoi capturer |
|---|---|---|
| `avatar.jpg` | Profil | Déjà installée ✓ |
| `saeventes1.png` | SAEVENTES | Schéma entrepôt / Visual Paradigm |
| `saeventes2.png` | SAEVENTES | Dashboard Power BI ou modèle en étoile |
| `datamining1.png` | Datamining | Courbes de croissance (R) |
| `datamining2.png` | Datamining | Résultats k-NN ou graphiques |
| `tetris.png` | Tetris API | Page Swagger `/docs` ou KPIs |
| `migration.png` | Migration NoSQL | Comparaison SQL vs MongoDB |
| `powerbi.png` | Climat agricole | Tableau de bord Power BI |
| `phr.png` | PHR Cybersécurité | Slide taxonomie malwares |
| `industrie.png` | Industrie française | Slide analyse sectorielle |

## Étapes

1. Faites une **capture d'écran** de chaque projet (Win + Shift + S)
2. Enregistrez le fichier dans **ce dossier** avec le nom exact du tableau
3. Dans le terminal, lancez :

```bash
npm run sync-images
```

4. Vérifiez le site : `npm run dev`

## Alternative : chemins personnalisés

Si vos fichiers sont ailleurs sur le PC, éditez `scripts/image-sources.json` :

```json
{
  "saeventes1": "C:\\Users\\Claudia\\Desktop\\mon-capture.png"
}
```

Puis relancez `npm run sync-images`.
