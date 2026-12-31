/**
 * Seventh-pass fix: the CNC machining page hero now uses the photo the owner attached
 * (the same shot exists locally as D:\图\case-03-home.webp, 800x600: spindle + coolant nozzles
 * machining an aluminium cavity block in a dark enclosure).
 */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { statSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve("D:/图", "case-03-home.webp");
const target = resolve(root, "public/images/services/cnc-machining-main.webp");
const meta = await sharp(src).metadata();
const w = 1600, h = 1100;
const scale = Math.max(w / meta.width, h / meta.height);
await sharp(src)
  .rotate()
  .modulate({ saturation: 0.95 })
  .resize(w, h, { fit: "cover", position: "centre" })
  .sharpen({ sigma: 0.5 + (scale - 1) * 0.8 })
  .webp({ quality: 80, effort: 4 })
  .toFile(target);
console.log(`ok  services/cnc-machining-main.webp  ${Math.round(statSync(target).size / 1024)} KB  (D:\\图\\case-03-home.webp ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);