/**
 * Tenth-pass image fix: the "Precision Parts Manufacturing" card on the home page used an orange-robots
 * assembly line photo; replaced with a machined precision parts photo from D:\下载图片 (#15 in mtime order).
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
const src = files[15];
const m = await sharp(src).metadata();
mkdirSync(resolve(root, "assets/home"), { recursive: true });
copyFileSync(src, resolve(root, /\.png$/i.test(src) ? "assets/home/parts-home-source.png" : /\.jpe?g$/i.test(src) ? "assets/home/parts-home-source.jpg" : "assets/home/parts-home-source.webp"));
const w = 1200, h = 750;
const scale = Math.max(w / m.width, h / m.height);
const target = resolve(root, "public/images/home/production-home.webp");
await sharp(src).rotate().modulate({ saturation: 0.96 }).resize(w, h, { fit: "cover", position: "centre" })
  .sharpen({ sigma: 0.5 + (scale - 1) * 0.8 }).webp({ quality: 80, effort: 4 }).toFile(target);
console.log(`ok  home/production-home.webp  ${Math.round(statSync(target).size / 1024)} KB  (D:\\下载图片\\${src.split(/[\\/]/).pop().slice(0, 30)} ${m.width}x${m.height}, scale ${scale.toFixed(2)})`);