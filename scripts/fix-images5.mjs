/**
 * Fifth-pass fixes (owner review):
 *   services/metal-mold-main.webp : precision stamping die assembly (D:\图\metal-mold.webp) - the page is
 *                                   "Precision Metal Mold", a die reads correctly (was a rough pile of stamped brackets)
 *   cases/case-01-cover.webp      : mold plate render (D:\图\case-01-cover.webp) - matches the 8-cavity hot-runner mold case
 *   ai/case001_technical.webp     : LPBF-printed metal parts (D:\图\metal-3d-printing-main-1.webp) - matches the
 *                                   "metal printed core insert" case (was a car engine belt photo)
 *   services/metal-3d-printing-main.webp : metal additive machine close-up (Unsplash, dark tone for the hero)
 */
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { statSync, mkdirSync, existsSync, rmSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DITU = "D:/图";
const tmp = resolve(root, "scripts/.image-tmp5");
mkdirSync(tmp, { recursive: true });
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) JUMOIM-website-builder/1.0";

async function fromFile(source, target, w, h, saturation) {
  const src = resolve(DITU, source);
  const meta = await sharp(src).metadata();
  const scale = Math.max(w / meta.width, h / meta.height);
  let p = sharp(src).rotate();
  if (saturation !== 1) p = p.modulate({ saturation });
  p = p.resize(w, h, { fit: "cover", position: "centre" });
  if (scale > 1.05) p = p.sharpen({ sigma: 0.55 + (scale - 1) * 0.45 });
  await p.webp({ quality: 78, effort: 4 }).toFile(resolve(root, target));
  console.log(`ok  ${target}  ${Math.round(statSync(resolve(root, target)).size / 1024)} KB  (D:\\图\\${source} ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);
}

async function fromUnsplash(photoId, target, w, h, saturation) {
  const jpg = resolve(tmp, photoId + ".jpg");
  if (!existsSync(jpg)) {
    execFileSync("curl", ["-sSL", "-m", "180", "-A", UA, "-o", jpg, `https://images.unsplash.com/${photoId}?fm=jpg&fit=crop&crop=entropy&w=${w}&h=${h}&q=82`], { stdio: "pipe" });
  }
  if (statSync(jpg).size < 8000) throw new Error(`unsplash download too small: ${photoId}`);
  let p = sharp(jpg);
  if (saturation !== 1) p = p.modulate({ saturation });
  await p.resize(w, h, { fit: "cover", position: "centre" }).webp({ quality: 78, effort: 4 }).toFile(resolve(root, target));
  console.log(`ok  ${target}  ${Math.round(statSync(resolve(root, target)).size / 1024)} KB  (Unsplash ${photoId})`);
}

await fromFile("metal-mold.webp", "public/images/services/metal-mold-main.webp", 1600, 1100, 0.85);
await fromFile("case-01-cover.webp", "public/images/cases/case-01-cover.webp", 1200, 750, 0.9);
await fromFile("metal-3d-printing-main-1.webp", "public/images/ai/case001_technical.webp", 1200, 750, 0.9);
await fromUnsplash("photo-1638959492386-f9a68d55c374", "public/images/services/metal-3d-printing-main.webp", 1600, 1100, 0.9);
rmSync(tmp, { recursive: true, force: true });