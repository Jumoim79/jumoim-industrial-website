/**
 * Ninth-pass image fix: home hero image now comes from D:\下载图片 (index 16 of the mtime-sorted list):
 * 1200x1080 photo of a CNC spindle finish-machining a large steel mold cavity block.
 */
import sharp from "sharp";
import { readdirSync, statSync, mkdirSync, copyFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = "D:/下载图片";
function walk(d, a = []) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p, a);
    else if (/\.(webp|jpe?g|png|avif)$/i.test(e.name)) a.push(p);
  }
  return a;
}
const files = walk(dir).filter((f) => statSync(f).size > 10000).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
const src = files[16];
const m = await sharp(src).metadata();
const ext = /\.png$/i.test(src) ? ".png" : /\.jpe?g$/i.test(src) ? ".jpg" : ".webp";
mkdirSync(resolve(root, "assets/home"), { recursive: true });
copyFileSync(src, resolve(root, "assets/home/hero-source" + ext));
const w = 1600, h = 1200;
const scale = Math.max(w / m.width, h / m.height);
const target = resolve(root, "public/images/home/hero-mold.webp");
await sharp(src).rotate().modulate({ saturation: 0.95 }).resize(w, h, { fit: "cover", position: "centre" })
  .sharpen({ sigma: 0.5 + (scale - 1) * 0.8 }).webp({ quality: 80, effort: 4 }).toFile(target);
console.log(`ok  home/hero-mold.webp  ${Math.round(statSync(target).size / 1024)} KB  (source ${m.width}x${m.height} ${src.split(/[\\/]/).pop().slice(0, 32)}, scale ${scale.toFixed(2)})`);