import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const TETRIS_SOURCE =
  "C:\\Users\\Claudia\\Downloads\\projet_intensif\\projet_intensif\\API_Team";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sourcesPath = path.join(__dirname, "document-sources.json");
const docsDir = path.join(root, "public", "documents");
const importDir = path.join(docsDir, "a-importer");
const manifestPath = path.join(docsDir, "manifest.json");

const VIEWABLE = new Set([".pdf"]);

function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

function fileType(ext) {
  if (VIEWABLE.has(ext)) return "pdf";
  return "download";
}

function copyFromImport(projectId, manifest) {
  const folder = path.join(importDir, projectId);
  if (!fs.existsSync(folder)) return;

  for (const file of fs.readdirSync(folder)) {
    const src = path.join(folder, file);
    if (!fs.statSync(src).isFile()) continue;

    const ext = path.extname(file).toLowerCase();
    const destName = slugify(path.basename(file, ext)) + ext;
    const destDir = path.join(docsDir, projectId);
    fs.mkdirSync(destDir, { recursive: true });
    fs.copyFileSync(src, path.join(destDir, destName));

    if (!manifest[projectId]) manifest[projectId] = [];
    if (!manifest[projectId].some((d) => d.file === destName)) {
      manifest[projectId].push({
        file: destName,
        label: path.basename(file, ext),
        type: fileType(ext),
      });
    }
  }
}

function packTetrisSource(manifest, report) {
  if (!fs.existsSync(TETRIS_SOURCE)) return;

  const staging = path.join(docsDir, "_staging", "api_team");
  const destDir = path.join(docsDir, "tetris");
  const zipName = "api_team_source.zip";
  const zipPath = path.join(destDir, zipName);

  fs.rmSync(staging, { recursive: true, force: true });
  fs.mkdirSync(staging, { recursive: true });
  fs.mkdirSync(destDir, { recursive: true });

  for (const entry of ["src", "docs"]) {
    const from = path.join(TETRIS_SOURCE, entry);
    if (fs.existsSync(from)) {
      fs.cpSync(from, path.join(staging, entry), { recursive: true });
    }
  }
  for (const file of ["README.md", "help.txt", "requirements.txt"]) {
    const from = path.join(TETRIS_SOURCE, file);
    if (fs.existsSync(from)) fs.copyFileSync(from, path.join(staging, file));
  }

  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  execSync(
    `powershell -NoProfile -Command "Compress-Archive -Path '${staging}\\*' -DestinationPath '${zipPath}' -Force"`,
    { stdio: "inherit" }
  );
  fs.rmSync(staging, { recursive: true, force: true });

  if (!manifest.tetris) manifest.tetris = [];
  if (!manifest.tetris.some((d) => d.file === zipName)) {
    manifest.tetris.push({
      file: zipName,
      label: "Code source API_Team (.zip)",
      type: "download",
    });
  }
  report.copied.push("tetris ← Code source API_Team (.zip)");
}

function main() {
  fs.mkdirSync(importDir, { recursive: true });
  const sources = JSON.parse(fs.readFileSync(sourcesPath, "utf8"));
  const manifest = {};
  const report = { copied: [], missing: [] };

  for (const [projectId, items] of Object.entries(sources)) {
    if (projectId.startsWith("_")) continue;
    manifest[projectId] = [];

    for (const item of items) {
      if (!item.src || !fs.existsSync(item.src)) {
        if (item.src) report.missing.push(`${projectId}: ${item.label} (${item.src})`);
        continue;
      }

      const ext = path.extname(item.src).toLowerCase();
      const base = slugify(path.basename(item.src, ext));
      const destName = base + ext;
      const destDir = path.join(docsDir, projectId);
      fs.mkdirSync(destDir, { recursive: true });
      fs.copyFileSync(item.src, path.join(destDir, destName));

      manifest[projectId].push({
        file: destName,
        label: item.label || path.basename(item.src),
        type: fileType(ext),
      });
      report.copied.push(`${projectId} ← ${item.label}`);
    }

    copyFromImport(projectId, manifest);
  }

  packTetrisSource(manifest, report);

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

  console.log("\n=== Sync documents portfolio ===\n");
  if (report.copied.length) {
    console.log("Documents copiés :");
    report.copied.forEach((line) => console.log("  ✓ " + line));
  }
  if (report.missing.length) {
    console.log("\nIntrouvables (vérifiez le chemin ou déposez dans public/documents/a-importer/{projet}/) :");
    report.missing.forEach((line) => console.log("  · " + line));
  }
  console.log(`\nManifest : public/documents/manifest.json\n`);
}

main();
