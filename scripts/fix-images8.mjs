/** Conformal cooling page hero: owner's real photo (transparent demo block + printed metal insert). */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { statSync, readdirSync, copyFileSync, mkdirSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pasted = "C:/Users/jury03/.pi-desktop/scratch/83815cd6-d795-481e-ba8a-038fdb3a314c/pasted";
const srcName = readdirSync(pasted).find((f) => f.startsWith("pasted-43a59d9c"));
const src = resolve(pasted, srcName);
mkdirSync(resolve(root, "assets/cases-src"), { recursive: true });
copyFileSync(src, resolve(root, "assets/cases-src/conformal-cooling-hero-source.jpeg"));
const meta = await sharp(src).metadata();
const w = 1600, h = 1100;
const scale = Math.max(w / meta.width, h / meta.height);
const target = resolve(root, "public/images/services/conformal-cooling-main.webp");
await sharp(src)
  .rotate()
  .modulate({ saturation: 0.95 })
  .resize(w, h, { fit: "cover", position: "centre" })
  .sharpen({ sigma: 0.6 + (scale - 1) * 0.7 })
  .webp({ quality: 80, effort: 4 })
  .toFile(target);
console.log(`ok  services/conformal-cooling-main.webp  ${Math.round(statSync(target).size / 1024)} KB  (source ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);