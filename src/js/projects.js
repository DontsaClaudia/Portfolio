export const projects = [
  {
    id: "saeventes",
    tag: "Système décisionnel - 2025-2026",
    title: "SAEVENTES - Data Warehouse",
    desc: "Conception complète d'un entrepôt de données pour l'analyse des ventes et livraisons d'une entreprise e-commerce. Architecture en étoile avec tables de faits et dimensions, KPIs financiers et logistiques.",
    pills: ["PostgreSQL", "SQL", "ETL", "Visual Paradigm", "Power BI"],
    images: ["saeventes1", "saeventes2"],
    steps: [
      { t: "Analyse de l'existant", p: "Étude de la base OLTP (8 tables). Identification des données exploitables et des anomalies (colonnes vides, types incorrects)." },
      { t: "Définition des KPIs", p: "8 indicateurs financiers (CA par produit, pays, transporteur, remises…) et 5 logistiques (délais, réappro, zones géo)." },
      { t: "Modélisation décisionnelle", p: "Architecture en étoile avec 2 tables de faits (FAIT_VENTE, FAIT_LIVRAISON) et 7 dimensions partagées." },
      { t: "Développement SQL", p: "Création du datawarehouse PostgreSQL, vues décisionnelles, index optimisés. Simulation ETL via scripts SQL." },
    ],
    cards: [
      { t: "Tables de faits", p: "FAIT_VENTES, FAIT_COMMANDES & FAIT_LIVRAISONS - quantité, montant, remise, délai, frais de port." },
      { t: "Dimensions", p: "7 : Temps, Produit, Client, Employé, Fournisseur, Transporteur, Lieu." },
      { t: "Coût estimé", p: "7 200 € coût humain. Outils 100% open source." },
      { t: "Durée", p: "4 mois et 3 semaines - 3 phases avec diagramme de Gantt." },
    ],
  },
  {
    id: "datamining",
    tag: "Datamining - 2025-2026",
    title: "Détection d'anomalies de croissance pédiatrique",
    desc: "Analyse de la croissance d'enfants (1 - 18 ans) pour détecter des profils atypiques pouvant indiquer un problème hormonal. Interpolation, classification supervisée, combinaison IMC + discordance sexe.",
    pills: ["R / RStudio", "k-NN", "Random Forest", "LDA", "ACP", "Power BI"],
    images: ["datamining1", "datamining2"],
    steps: [
      { t: "Prétraitement", p: "Gestion des valeurs manquantes, interpolation linéaire taille, spline naturelle - 18 points par enfant." },
      { t: "Analyse descriptive", p: "Courbes moyennes filles/garçons. Tests t de Student par âge. Densités par classe d'âge." },
      { t: "Modélisation supervisée", p: "Comparaison k-NN, LDA, régression logistique, arbre, Naïve Bayes. Validation croisée 5-fold. k-NN retenu." },
      { t: "Détection d'anomalies", p: "Alerte hormonale si discordance sexe + IMC anormal (<18 ou >35). 18 172 enfants analysés." },
    ],
    cards: [
      { t: "Algorithme", p: "k-NN - meilleure exactitude en validation croisée 5-fold." },
      { t: "Variables", p: "Taille, poids interpolés, âge, IMC calculé." },
      { t: "Résultat clé", p: "Divergence significative filles/garçons à partir de 11 - 12 ans." },
      { t: "Alerte", p: "Discordance sexe + IMC hors norme → alerte_hormonale = TRUE." },
    ],
  },
  {
    id: "tetris",
    tag: "API REST - 2025-2026",
    title: "Tetris Analytics Dashboard",
    desc: "API REST FastAPI exposant les données de parties de Tetris stockées dans MongoDB. KPIs globaux, évolution des scores, distribution des actions et performance par tour.",
    pills: ["FastAPI", "MongoDB", "Python", "Uvicorn", "Swagger"],
    images: ["tetris"],
    links: [
      { label: "Dépôt GitHub - UCA-CORP/API_Team", url: "https://github.com/UCA-CORP/API_Team" },
      { label: "Vidéo de présentation", url: "https://www.youtube.com/watch?v=J7SXGbShbj8" },
    ],
    steps: [
      { t: "Architecture", p: "Structure src/main.py, database/connection.py, routes/. Modèles Pydantic : Partie, Tour, Action." },
      { t: "Endpoints données", p: "GET /parties, /parties/{id}, /tours, /actions, /statistiques." },
      { t: "Endpoints analytiques", p: "KPIs globaux, répartition par niveau, évolution score, performance par tour." },
      { t: "Déploiement", p: "Swagger auto sur /docs. Uvicorn --reload. MongoDB : tint_db / tint_raw_data." },
    ],
    cards: [
      { t: "Base", p: "MongoDB Atlas - tint_db, collection tint_raw_data." },
      { t: "Framework", p: "FastAPI + Uvicorn + Swagger intégré." },
      { t: "KPIs", p: "Score max, score moyen, nb parties, répartition par niveau." },
      { t: "Endpoints", p: "6 données + 4 analytiques, tous GET." },
    ],
  },
  {
    id: "migration",
    tag: "Migration NoSQL - 2025-2026",
    title: "Migration PostgreSQL → MongoDB",
    desc: "Migration d'une base relationnelle PostgreSQL (6 tables) vers MongoDB. Dénormalisation des documents pour améliorer les performances et réduire le coût des jointures.",
    pills: ["PostgreSQL", "MongoDB", "JSON", "$lookup", "$aggregate", "mongoimport"],
    images: ["migration"],
    steps: [
      { t: "Base source", p: "6 tables PostgreSQL : employees, departments, dept_emp, dept_manager, titles, salaries. Mesure avec EXPLAIN." },
      { t: "Export JSON", p: "Fonctions row_to_json, json_agg et COPY pour exporter chaque table en fichier JSON." },
      { t: "Import MongoDB", p: "Commande mongoimport. Base cible : employees, 6 collections distinctes." },
      { t: "Dénormalisation", p: "Fusion via $lookup + $project. Opérateur $out pour sauvegarder la nouvelle collection." },
    ],
    cards: [
      { t: "Avant", p: "Jointure SQL 3 tables - mesuré avec EXPLAIN ANALYZE." },
      { t: "Après", p: "Document enrichi - titles[] et salaries[] embarqués. Accès sans jointure." },
      { t: "Gain", p: "Réduction du temps d'accès à la lecture." },
      { t: "Limite", p: "Redondance - adapté si données toujours accédées ensemble." },
    ],
  },
  {
    id: "powerbi",
    tag: "Prévision - Déc. 2024 - Fév. 2025",
    title: "Prévision des conditions climatiques agricoles",
    desc: "Application de prévision des conditions climatiques pour les cultures françaises. Visualisation sur tableau de bord Power BI et automatisation des traitements.",
    pills: ["Python", "Power BI", "ETL", "Automatisation"],
    images: ["powerbi"],
    steps: [
      { t: "Collecte", p: "Récupération des données climatiques. Nettoyage via pipeline ETL Python." },
      { t: "Modélisation", p: "Modèles de prévision (température, pluviométrie) adaptés aux cultures françaises." },
      { t: "Visualisation", p: "Tableau de bord Power BI interactif par région." },
      { t: "Automatisation", p: "Scripts Python pour mise à jour régulière automatisée." },
    ],
    cards: [
      { t: "Outil", p: "Power BI - restitution visuelle interactive." },
      { t: "ETL", p: "Scripts Python automatisés." },
      { t: "Cible", p: "Cultures françaises - aide à la décision agricole." },
      { t: "Durée", p: "3 mois (décembre 2024 - février 2025)." },
    ],
  },
  {
    id: "phr",
    tag: "Cybersécurité - Janvier 2026",
    title: "PHR - Catégorisation des virus informatiques",
    desc: "Présentation académique sur la catégorisation et le fonctionnement des virus informatiques dans le cadre de la SAÉ Pentest, Hacking éthique et Renforcement. Taxonomie des malwares, familles de propagation et mécanismes de détection.",
    pills: ["Cybersécurité", "Pentest", "Antivirus", "EDR", "Hacking éthique"],
    images: ["phr"],
    steps: [
      { t: "Panorama des malwares", p: "Définition du malware selon le triptyque CIA (Confidentialité, Intégrité, Disponibilité). Classification par axe de propagation (famille) et par objectif (payload)." },
      { t: "Familles de propagation", p: "Virus (dépend d'un hôte), Ver/Worm (autonome, diffusion réseau rapide), Cheval de Troie. Conséquences défensives distinctes pour chaque famille." },
      { t: "Typologie des virus", p: "Virus de macros (Melissa 1999), polymorphes (Tequila 1991), secteur d'amorçage (Brain 1986), furtifs (Frodo/4096), flibustiers (CIH/Chernobyl 1998), compagnons." },
      { t: "Détection et réponse", p: "Antivirus (signatures, heuristique, quarantaine) vs EDR (télémétrie, détection comportementale, isolation réseau). Exemples : Avast, CrowdStrike Falcon, Microsoft Defender." },
    ],
    cards: [
      { t: "SAÉ", p: "5-07 PHR - Pentest, Hacking éthique et Renforcement - IUT Aurillac, janvier 2026." },
      { t: "Équipe", p: "Travail en groupe de 5 : Jean-David, Claudia, Lore, Adiaratou, Viny." },
      { t: "Livrables", p: "Présentation 10 slides (LaTeX Beamer) couvrant taxonomie, mécanismes et défenses." },
      { t: "Compétences", p: "Cybersécurité, analyse des menaces, antivirus/EDR, communication technique." },
    ],
  },
  {
    id: "industrie",
    tag: "Économie industrielle - Février 2026",
    title: "L'industrie française - Analyse sectorielle",
    desc: "Analyse macroéconomique de l'industrie française présentée en BUT3 SD : déclin structurel de l'industrie manufacturière, diagnostic conjoncturel de la réindustrialisation, et étude approfondie des secteurs aéronautique et luxe.",
    pills: ["Économie industrielle", "Aéronautique", "Luxe / Textile", "Power BI", "Travail en groupe"],
    images: ["industrie"],
    steps: [
      { t: "Contexte industriel français", p: "Analyse des grandes ruptures depuis les Trente Glorieuses : chocs pétroliers, transformations technologiques, montée des services et concurrence internationale." },
      { t: "Évolution structurelle", p: "Le poids de l'industrie manufacturière dans le PIB passe de 16% (1990) à ~9,5% (2025). L'emploi sectoriel recule de 3,35 à 2,84 millions de salariés entre 2006 et 2025." },
      { t: "Diagnostic conjoncturel", p: "Réindustrialisation en pause : 44 ouvertures contre 82 fermetures au S1 2025. Contraste entre industrie traditionnelle (compétitivité-coût) et usines de demain (compétitivité-qualité)." },
      { t: "Secteur aéronautique", p: "Excédent commercial de +27,4 Md€ en 2025. Concentration de l'emploi en Grand Sud-Ouest. Priorités 2026 : transition écologique, empreinte carbone, tensions géopolitiques et défense." },
      { t: "Secteur luxe - Auvergne-Rhône-Alpes", p: "Le textile ARA résiste mieux que la moyenne nationale. Reprise post-2016 portée par le luxe. Facteurs : NFT/blockchain, réglementation européenne, dynamiques socioculturelles." },
    ],
    cards: [
      { t: "Contexte", p: "SAÉ BUT3 SD - IUT Aurillac - Présenté le 10/02/2026, supervisé par M. Jean Yves BERGERON." },
      { t: "Équipe", p: "Viny Presty NAKAVOUA, Claudia Babette DONTSA, Jean-David SASSO, Noah CANTIN." },
      { t: "Livrables", p: "Présentation 10 slides couvrant macro, aéronautique et luxe, avec données INSEE et Eurostat." },
      { t: "Compétences", p: "Analyse économique sectorielle, lecture de données macro, visualisation, travail en groupe." },
    ],
  },
];

let imageManifest = {};

export function setImageManifest(manifest) {
  imageManifest = manifest;
}

export function imgPath(stem) {
  const file = imageManifest[stem] || `${stem}.svg`;
  return `/images/${file}`;
}

export function buildCarousel(id, images) {
  if (images.length === 1) {
    return `<img src="${imgPath(images[0])}" alt="">`;
  }
  const slides = images
    .map((file) => `<div class="carousel-slide"><img src="${imgPath(file)}" alt=""></div>`)
    .join("");
  const dots = images
    .map((_, i) => `<button type="button" class="carousel-dot${i === 0 ? " active" : ""}" data-carousel="${id}" data-index="${i}"></button>`)
    .join("");
  return `<div class="carousel" id="car-${id}"><div class="carousel-track" id="track-${id}">${slides}</div><button type="button" class="carousel-btn prev" data-carousel="${id}" data-dir="-1">‹</button><button type="button" class="carousel-btn next" data-carousel="${id}" data-dir="1">›</button><div class="carousel-dots">${dots}</div></div>`;
}

export function buildDetailImages(images) {
  if (images.length === 1) {
    return `<img src="${imgPath(images[0])}" alt="" style="width:100%;height:auto;display:block;border-radius:4px">`;
  }
  return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;margin-bottom:0.5rem">${images
    .map((file) => `<img src="${imgPath(file)}" alt="" style="width:100%;height:auto;display:block;border-radius:4px">`)
    .join("")}</div>`;
}
