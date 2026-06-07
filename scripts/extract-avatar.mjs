import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const match = html.match(/src="(data:image\/jpeg;base64,[^"]+)"/);
if (!match) {
  console.error("Avatar not found");
  process.exit(1);
}
const b64 = match[1].replace(/^data:image\/jpeg;base64,/, "");
const outDir = path.join(root, "assets", "images");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "avatar.jpg"), Buffer.from(b64, "base64"));
console.log("Avatar saved to assets/images/avatar.jpg");
