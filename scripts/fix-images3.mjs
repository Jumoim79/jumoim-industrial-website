/**
 * Third-pass image fixes (driven by owner review of the live pages):
 *   - cases/case-02-cover.webp      : progressive stamping die render from D:\图 (steel coils were off-subject)
 *   - home/conformal-cooling-home.webp : the conventional-vs-conformal cutaway comparison the owner asked for,
 *                                     composed side by side on a 1600x900 canvas (colours kept)
 *   - services/conformal-cooling-main.webp : single cutaway render (fits the 16:11 hero without white bars)
 */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { statSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DITU = "D:/图";
const log = (t, p) => console.log(`${t}  ${p}  ${Math.round(statSync(resolve(root, p)).size / 1024)} KB`);

// 1) case-02-cover: progressive die render
await sharp(resolve(DITU, "case-02-cover.webp"))
  .rotate()
  .modulate({ saturation: 0.9 })
  .resize(1200, 750, { fit: "cover", position: "centre" })
  .webp({ quality: 78, effort: 4 })
  .toFile(resolve(root, "public/images/cases/case-02-cover.webp"));
log("ok", "public/images/cases/case-02-cover.webp");

// 2) home band: two-panel comparison composed on a white 1600x900 canvas
{
  const src = resolve(DITU, "conformal-cooling.webp");
  const meta = await sharp(src).metadata();
  const H = meta.height; // 900
  const leftW = 856; // measured content box of the solid cutaway block
  const rightX = 1000, rightW = 670; // white-background cutaway with red conformal channels
  const targetH = 880;
  const scale = targetH / H;
  const lw = Math.round(leftW * scale), rw = Math.round(rightW * scale);
  const gap = 60;
  const total = lw + gap + rw;
  const x0 = Math.round((1600 - total) / 2);
  const y0 = Math.round((900 - targetH) / 2);
  const left = await sharp(src).extract({ left: 0, top: 0, width: leftW, height: H }).resize({ height: targetH }).toBuffer();
  const right = await sharp(src).extract({ left: rightX, top: 0, width: rightW, height: H }).resize({ height: targetH }).toBuffer();
  await sharp({ create: { width: 1600, height: 900, channels: 3, background: { r: 255, g: 255, b: 255 } } })
    .composite([{ input: left, left: x0, top: y0 }, { input: right, left: x0 + lw + gap, top: y0 }])
    .webp({ quality: 80, effort: 4 })
    .toFile(resolve(root, "public/images/home/conformal-cooling-home.webp"));
  log("ok", "public/images/home/conformal-cooling-home.webp");
}

// 3) services hero: single cutaway render (grey gradient background), upscaled with sharpening
await sharp(resolve(DITU, "conformal-cooling-home.webp"))
  .rotate()
  .modulate({ saturation: 0.9 })
  .resize(1600, 1100, { fit: "cover", position: "centre" })
  .sharpen({ sigma: 0.9 })
  .webp({ quality: 78, effort: 4 })
  .toFile(resolve(root, "public/images/services/conformal-cooling-main.webp"));
log("ok", "public/images/services/conformal-cooling-main.webp");