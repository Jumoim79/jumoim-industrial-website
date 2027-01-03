import sharp from "sharp";
import { readdirSync, copyFileSync, mkdirSync, statSync, renameSync, existsSync } from "node:fs";
import { resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pasted = "C:/Users/jury03/.pi-desktop/scratch/83815cd6-d795-481e-ba8a-038fdb3a314c/pasted";
const srcDir = resolve(root, "assets/cases-src");
mkdirSync(srcDir, { recursive: true });

// slug -> [pasted file prefix, optional D:\图 alternative]
const plan = [
  ["aluminium-3d-printed-bracket", "pasted-f8bac7d1", null],
  ["printed-conformal-cooling-insert", "pasted-43a59d9c", null],
  ["cnc-machined-aluminium-housing", "pasted-d88020c2", null],
  ["stamping-die-set", "pasted-9945fdaa", "D:/图/metal-mold-home.webp"], // pasted 500x500 is a smaller copy of the same die render
  ["mold-core-cnc-machining", "pasted-5cb24f20", null],
];

const files = readdirSync(pasted);
for (const [slug, prefix, fallback] of plan) {
  let source = files.find((f) => f.startsWith(prefix));
  let srcPath;
  if (source) {
    srcPath = resolve(pasted, source);
    const archived = resolve(srcDir, slug + extname(source));
    copyFileSync(srcPath, archived);
    srcPath = archived;
  }
  if (fallback && (!source || (await sharp(srcPath).metadata()).width < 800)) {
    srcPath = resolve(fallback);
    copyFileSync(srcPath, resolve(srcDir, slug + extname(fallback)));
  }
  const meta = await sharp(srcPath).metadata();
  const w = 1200, h = 750;
  const scale = Math.max(w / meta.width, h / meta.height);
  let p = sharp(srcPath).rotate().modulate({ saturation: 0.96 }).resize(w, h, { fit: "cover", position: "centre" });
  if (scale > 1.05) p = p.sharpen({ sigma: 0.5 + (scale - 1) * 0.7 });
  const target = resolve(root, `public/images/cases/${slug}.webp`);
  await p.webp({ quality: 80, effort: 4 }).toFile(target);
  console.log(`ok  ${slug}.webp  ${Math.round(statSync(target).size / 1024)} KB  (src ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);
}