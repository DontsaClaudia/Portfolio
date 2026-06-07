import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const imagesDir = path.join(root, "public", "images");
const importDir = path.join(imagesDir, "a-importer");
const manifestPath = path.join(imagesDir, "manifest.json");
const sourcesPath = path.join(__dirname, "image-sources.json");

const REAL_EXT = [".png", ".jpg", ".jpeg", ".webp"];
const ALL_EXT = [...REAL_EXT, ".svg"];

const stems = [
  "avatar",
  "saeventes1",
  "saeventes2",
  "datamining1",
  "datamining2",
  "tetris",
  "migration",
  "powerbi",
  "phr",
  "industrie",
];

const hints = {
  avatar: "Photo portrait (déjà installée si avatar.jpg existe)",
  saeventes1: "SAEVENTES — schéma entrepôt ou Power BI (vue 1)",
  saeventes2: "SAEVENTES — modèle en étoile ou dashboard (vue 2)",
  datamining1: "Datamining — courbes de croissance R (vue 1)",
  datamining2: "Datamining — résultats k-NN ou Power BI (vue 2)",
  tetris: "Tetris — Swagger /docs ou dashboard analytics",
  migration: "Migration — comparaison PostgreSQL vs MongoDB",
  powerbi: "Climat agricole — tableau de bord Power BI",
  phr: "PHR — slide taxonomie des malwares",
  industrie: "Industrie française — slide analyse sectorielle",
};

function collectStems() {
  return stems;
}

function findFile(stem, dirs) {
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const ext of ALL_EXT) {
      const file = path.join(dir, stem + ext);
      if (fs.existsSync(file)) return { file, ext, source: dir };
    }
  }
  return null;
}

function isRealImage(ext) {
  return REAL_EXT.includes(ext.toLowerCase());
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function loadSources() {
  if (!fs.existsSync(sourcesPath)) return {};
  const data = JSON.parse(fs.readFileSync(sourcesPath, "utf8"));
  const out = {};
  for (const [stem, value] of Object.entries(data)) {
    if (stem.startsWith("_") || !value) continue;
    out[stem] = value;
  }
  return out;
}

function main() {
  fs.mkdirSync(importDir, { recursive: true });
  const stems = collectStems();
  const sources = loadSources();
  const manifest = {};
  const report = { ok: [], missing: [], copied: [] };

  for (const stem of stems) {
    let match = null;

    if (sources[stem] && fs.existsSync(sources[stem])) {
      const ext = path.extname(sources[stem]).toLowerCase();
      match = { file: sources[stem], ext, source: "image-sources.json" };
    }

    if (!match) {
      match = findFile(stem, [importDir, imagesDir]);
    }

    if (match) {
      const destName = stem + match.ext;
      const dest = path.join(imagesDir, destName);

      if (match.source === importDir || match.source === "image-sources.json") {
        copyFile(match.file, dest);
        report.copied.push(`${stem} ← ${path.basename(match.file)}`);
      }

      manifest[stem] = destName;
      const kind = isRealImage(match.ext) ? "✓" : "○ placeholder";
      report.ok.push(`${kind}  ${stem} → ${destName}`);
      continue;
    }

    const fallback = findFile(stem, [imagesDir]);
    if (fallback) {
      manifest[stem] = stem + fallback.ext;
      report.ok.push(`○ placeholder  ${stem} → ${manifest[stem]}`);
    } else {
      manifest[stem] = `${stem}.svg`;
      report.missing.push(stem);
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

  console.log("\n=== Sync images portfolio ===\n");
  if (report.copied.length) {
    console.log("Fichiers importés :");
    report.copied.forEach((line) => console.log("  " + line));
    console.log("");
  }
  console.log("État des visuels :");
  report.ok.forEach((line) => console.log("  " + line));

  if (report.missing.length) {
    console.log("\nManquants (à déposer dans public/images/a-importer/) :");
    for (const stem of report.missing) {
      console.log(`  • ${stem}.png  — ${hints[stem] || ""}`);
    }
  }

  console.log(`\nManifest mis à jour : public/images/manifest.json`);
  console.log("Relancez : npm run dev\n");
}

main();
