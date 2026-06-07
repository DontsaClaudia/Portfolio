# Documents à importer

Déposez ici vos rapports PDF (ou PPTX exporté en PDF) **par projet** :

```
a-importer/
  phr/           ← présentation PHR cybersécurité
  industrie/     ← présentation industrie française
  saeventes/     ← documents supplémentaires
  ...
```

Puis lancez :

```bash
npm run sync-documents
```

Les PDF seront consultables directement dans le portfolio. Les fichiers `.pbix`, `.docx`, `.zip` sont proposés en téléchargement.

Pour ajouter un chemin personnalisé, éditez `scripts/document-sources.json`.
