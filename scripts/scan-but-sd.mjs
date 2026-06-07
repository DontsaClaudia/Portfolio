import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const index = JSON.parse(fs.readFileSync(path.join(__dirname, "but-sd-index.json"), "utf8"));
const base = index.basePath;

console.log("\n=== Ressources F:\\BUT_SD pour le portfolio ===\n");

if (!fs.existsSync(base)) {
  console.error(`Dossier introuvable : ${base}`);
  console.error("Branchez la partition F: (cours) et relancez.\n");
  process.exit(1);
}

for (const [id, project] of Object.entries(index.projects)) {
  const folder = path.join(base, project.folder);
  const exists = fs.existsSync(folder);
  console.log(`▸ ${id.toUpperCase()}  (${project.folder}/) ${exists ? "✓" : "✗"}`);

  for (const file of project.sources) {
    const full = path.join(folder, file.replace(/\//g, path.sep));
    const ok = fs.existsSync(full);
    console.log(`    ${ok ? "✓" : "·"} ${file}`);
  }

  if (project.note) console.log(`    → ${project.note}`);
  console.log("");
}

console.log("Pour remplacer une image : capture depuis le PDF/PBIX/RStudio,");
console.log("déposez dans public/images/a-importer/, puis npm run sync-images\n");
