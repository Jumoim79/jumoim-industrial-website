/**
 * Fourth-pass image fixes (owner review):
 *   - services/production-main.webp   : injection-mold factory hall (D:\图\production-main.webp) for the
 *                                       "Manufacturing capabilities" hero (was a dark steel-mill photo)
 *   - services/quality-control-main.webp : CMM / vision probe inspecting a machined aluminium part
 *                                       (D:\图\quality-control.webp) for the "Quality" hero
 */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { statSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DITU = "D:/图";

async function convert(source, target, w, h, saturation) {
  const src = resolve(DITU, source);
  const meta = await sharp(src).metadata();
  const scale = Math.max(w / meta.width, h / meta.height);
  let p = sharp(src).rotate();
  if (saturation !== 1) p = p.modulate({ saturation });
  p = p.resize(w, h, { fit: "cover", position: "centre" });
  if (scale > 1.05) p = p.sharpen({ sigma: 0.55 + (scale - 1) * 0.45 });
  await p.webp({ quality: 78, effort: 4 }).toFile(resolve(root, target));
  console.log(`ok  ${target}  ${Math.round(statSync(resolve(root, target)).size / 1024)} KB  (source ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);
}

await convert("production-main.webp", "public/images/services/production-main.webp", 1600, 1100, 0.85);
await convert("quality-control.webp", "public/images/services/quality-control-main.webp", 1600, 1100, 0.9);