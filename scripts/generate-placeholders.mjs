import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "images");

const placeholders = [
  { file: "saeventes1.svg", title: "SAEVENTES", subtitle: "Data Warehouse · Vue 1", color: "#1a1a2e", accent: "#4f7cac" },
  { file: "saeventes2.svg", title: "SAEVENTES", subtitle: "Architecture en étoile · Vue 2", color: "#243b55", accent: "#4f7cac" },
  { file: "datamining1.svg", title: "Datamining", subtitle: "Croissance pédiatrique · Vue 1", color: "#2d6a4f", accent: "#95d5b2" },
  { file: "datamining2.svg", title: "Datamining", subtitle: "Classification k-NN · Vue 2", color: "#1b4332", accent: "#95d5b2" },
  { file: "tetris.svg", title: "Tetris Analytics", subtitle: "API FastAPI + MongoDB", color: "#5c4d7d", accent: "#c9b6ff" },
  { file: "migration.svg", title: "Migration NoSQL", subtitle: "PostgreSQL → MongoDB", color: "#4a4e69", accent: "#f2e9e4" },
  { file: "powerbi.svg", title: "Climat agricole", subtitle: "Power BI · Prévision", color: "#006d77", accent: "#83c5be" },
  { file: "phr.svg", title: "PHR Cybersécurité", subtitle: "Taxonomie des malwares", color: "#780000", accent: "#fca311" },
  { file: "industrie.svg", title: "Industrie française", subtitle: "Analyse sectorielle", color: "#003049", accent: "#669bbc" },
];

function svg({ title, subtitle, color, accent }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${title}">
  <rect width="800" height="450" fill="${color}"/>
  <rect x="40" y="40" width="720" height="370" rx="12" fill="none" stroke="${accent}" stroke-width="2" opacity="0.35"/>
  <text x="400" y="210" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="42">${title}</text>
  <text x="400" y="255" text-anchor="middle" fill="${accent}" font-family="Arial, sans-serif" font-size="20">${subtitle}</text>
  <text x="400" y="320" text-anchor="middle" fill="#ffffff" opacity="0.55" font-family="Arial, sans-serif" font-size="14">Remplacer par votre capture dans public/images/</text>
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });
for (const item of placeholders) {
  fs.writeFileSync(path.join(outDir, item.file), svg(item));
}
console.log(`Generated ${placeholders.length} placeholder images.`);
