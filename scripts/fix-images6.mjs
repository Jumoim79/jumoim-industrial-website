/**
 * Sixth-pass fixes (owner review of the three service hero images):
 *   services/cnc-machining-main.webp        : CNC machining centre (D:\图\image.jpg) instead of a production line
 *   services/metal-3d-printing-main.webp    : LPBF-printed lattice part (D:\图\metal-3d-printing-home.webp) as requested
 *   services/conformal-cooling-main.webp    : conformal cooling channel block (D:\图\conformal-cooling-home-2.webp)
 *                                             - the attached reference photo (with a 3rd-party watermark) is not
 *                                               available as a local file, so the local blue-channel render is used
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
  if (scale > 1.05) p = p.sharpen({ sigma: 0.5 + (scale - 1) * 0.8 });
  await p.webp({ quality: 80, effort: 4 }).toFile(resolve(root, target));
  console.log(`ok  ${target}  ${Math.round(statSync(resolve(root, target)).size / 1024)} KB  (D:\\图\\${source} ${meta.width}x${meta.height}, scale ${scale.toFixed(2)})`);
}

await convert("image.jpg", "public/images/services/cnc-machining-main.webp", 1600, 1100, 0.95);
await convert("metal-3d-printing-home.webp", "public/images/services/metal-3d-printing-main.webp", 1600, 1100, 0.92);
await convert("conformal-cooling-home-2.webp", "public/images/services/conformal-cooling-main.webp", 1600, 1100, 0.92);