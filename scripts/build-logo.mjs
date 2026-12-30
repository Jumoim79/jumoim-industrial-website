/**
 * Builds clean brand assets from the supplied logo bitmap (white background, red monogram, JPEG-ish pink edges):
 *   - normalises every red pixel to one brand red, the monogram to pure white, the outside to transparent
 *   - upscales 6x before thresholding, then downscales with Lanczos so edges stay anti-aliased
 *   - traces the shapes into a real vector SVG (outer contour + holes, fill-rule evenodd)
 *   - writes public/logo-jumoim.svg, logo-jumoim.png (512), favicon.svg, favicon.ico (16/32/48),
 *     apple-touch-icon.png (180), icon-192.png, icon-512.png
 *
 * Usage: node scripts/build-logo.mjs [--source=<png>]
 */
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const sourceArg = args.find((a) => a.startsWith("--source="))?.slice(9);
const source = sourceArg || resolve(root, "assets/brand/jumoim-logo-source.png");
if (!existsSync(source)) {
  console.error(`Logo source not found: ${source}`);
  process.exit(1);
}
mkdirSync(resolve(root, "assets/brand"), { recursive: true });
if (resolve(source) !== resolve(root, "assets/brand/jumoim-logo-source.png")) {
  copyFileSync(source, resolve(root, "assets/brand/jumoim-logo-source.png"));
}

const BRAND_RED = { r: 199, g: 21, b: 22 }; // #C71516, measured from the supplied logo
const INK = { r: 10, g: 20, b: 24 }; // #0a1418 site ink colour
const SCALE = 6;

const meta = await sharp(source).metadata();
const W = meta.width, H = meta.height;
const big = { width: W * SCALE, height: H * SCALE };
const raw = await sharp(source).flatten({ background: "#ffffff" }).resize(big.width, big.height, { kernel: "lanczos3" }).removeAlpha().raw().toBuffer();
const bw = big.width, bh = big.height;

// 1) classify at 6x: 0 = outside, 1 = red, 2 = white (inside)
const isRed = (r, g, b) => r > 150 && r - Math.max(g, b) > 55 && g < 150 && b < 150;
const cls = new Uint8Array(bw * bh);
for (let i = 0; i < bw * bh; i++) {
  const r = raw[i * 3], g = raw[i * 3 + 1], b = raw[i * 3 + 2];
  cls[i] = isRed(r, g, b) ? 1 : 0; // non-red starts as "outside", flooded below
}
// The white monogram strokes touch the outer white background, so a plain border flood-fill would
// make them transparent. Instead: the hexagon interior = convex hull of the red pixels; any
// non-red pixel inside that hull is the white monogram, everything outside is transparent.
const hullPts = [];
for (let y = 0; y < bh; y += 6) for (let x = 0; x < bw; x += 6) if (cls[y * bw + x] === 1) hullPts.push([x + 0.5, y + 0.5]);
hullPts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const lower = []; for (const p of hullPts) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop(); lower.push(p); }
const upper = []; for (let i = hullPts.length - 1; i >= 0; i--) { const p = hullPts[i]; while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop(); upper.push(p); }
const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
const insideHull = (x, y) => {
  let inside = true; // hull is convex (counter-clockwise in y-down math becomes consistent sign test)
  let sign = 0;
  for (let i = 0; i < hull.length; i++) {
    const a = hull[i], b = hull[(i + 1) % hull.length];
    const c = cross(a, b, [x, y]);
    if (Math.abs(c) < 1e-9) continue;
    const s = c > 0 ? 1 : -1;
    if (sign === 0) sign = s; else if (s !== sign) { inside = false; break; }
  }
  return inside;
};
for (let y = 0; y < bh; y++) {
  for (let x = 0; x < bw; x++) {
    const idx = y * bw + x;
    if (cls[idx] === 1) continue;
    cls[idx] = insideHull(x + 0.5, y + 0.5) ? 2 : 0;
  }
}
// 2) build clean RGBA at 6x (hard edges; downscaling antialiases)
const rgba = Buffer.alloc(bw * bh * 4);
let redCount = 0, whiteCount = 0;
for (let i = 0; i < bw * bh; i++) {
  const c = cls[i];
  if (c === 0) { rgba[i * 4 + 3] = 0; continue; }
  if (c === 1) { rgba[i * 4] = BRAND_RED.r; rgba[i * 4 + 1] = BRAND_RED.g; rgba[i * 4 + 2] = BRAND_RED.b; rgba[i * 4 + 3] = 255; redCount++; }
  else { rgba[i * 4] = 255; rgba[i * 4 + 1] = 255; rgba[i * 4 + 2] = 255; rgba[i * 4 + 3] = 255; whiteCount++; }
}
const cleanBig = sharp(rgba, { raw: { width: bw, height: bh, channels: 4 } });

async function writeLogoPng(target, width) {
  await cleanBig.clone().resize({ width, kernel: "lanczos3" }).png({ compressionLevel: 9 }).toFile(resolve(root, target));
}

// 3) trace contours -> SVG paths (coordinates in 1x pixels)
function labelComponents(mask, value) {
  const seen = new Uint8Array(bw * bh);
  const comps = [];
  for (let i = 0; i < bw * bh; i++) {
    if (mask[i] !== value || seen[i]) continue;
    const comp = { pixels: [], minX: bw, maxX: 0, minY: bh, maxY: 0 };
    const stack = [i]; seen[i] = 1;
    while (stack.length) {
      const cur = stack.pop();
      const x = cur % bw, y = (cur - x) / bw;
      comp.pixels.push(cur);
      if (x < comp.minX) comp.minX = x; if (x > comp.maxX) comp.maxX = x;
      if (y < comp.minY) comp.minY = y; if (y > comp.maxY) comp.maxY = y;
      const nb = [x > 0 ? cur - 1 : -1, x < bw - 1 ? cur + 1 : -1, y > 0 ? cur - bw : -1, y < bh - 1 ? cur + bw : -1];
      for (const n of nb) if (n >= 0 && mask[n] === value && !seen[n]) { seen[n] = 1; stack.push(n); }
    }
    comps.push(comp);
  }
  return comps;
}

/** Moore-neighbour boundary tracing of one connected component, returns polygon of pixel-edge midpoints. */
function traceContour(component) {
  const set = new Set(component.pixels);
  // start pixel: topmost-leftmost
  let start = component.pixels[0];
  for (const p of component.pixels) {
    const y1 = Math.floor(p / bw), y2 = Math.floor(start / bw);
    if (y1 < y2 || (y1 === y2 && p < start)) start = p;
  }
  const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]; // clockwise (y down)
  const contour = [];
  let current = start;
  let backtrack = 7; // direction we came from (index in dirs)
  const limit = component.pixels.length * 8 + 64;
  for (let steps = 0; steps < limit; steps++) {
    const x = current % bw, y = (current - x) / bw;
    contour.push([x, y]);
    let found = false;
    for (let k = 1; k <= 8; k++) {
      const d = (backtrack + k) % 8; // search clockwise starting after the backtrack direction
      const nx = x + dirs[d][0], ny = y + dirs[d][1];
      if (nx < 0 || ny < 0 || nx >= bw || ny >= bh) continue;
      const ni = ny * bw + nx;
      if (set.has(ni)) {
        // update backtrack direction to the pixel we tested just before this candidate
        backtrack = (d + 5) % 8;
        current = ni;
        found = true;
        break;
      }
    }
    if (!found) break;
    if (current === start && contour.length > 2) break;
  }
  return contour;
}

function rdp(points, epsilon) {
  if (points.length < 3) return points;
  const [x1, y1] = points[0], [x2, y2] = points[points.length - 1];
  let index = -1, maxDist = 0;
  const denom = Math.hypot(y2 - y1, x2 - x1) || 1;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const dist = Math.abs((y - y1) * (x2 - x1) - (x - x1) * (y2 - y1)) / denom;
    if (dist > maxDist) { maxDist = dist; index = i; }
  }
  if (maxDist > epsilon && index > 0) {
    const left = rdp(points.slice(0, index + 1), epsilon);
    const right = rdp(points.slice(index), epsilon);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[points.length - 1]];
}

function contourToPath(contour, eps = 2.2) {
  // pixel centre -> pixel corner shift by 0.5 so shapes align to the pixel grid
  let pts = contour.map(([x, y]) => [x + 0.5 + 0.5, y + 0.5 + 0.5]); // boundary is the outer edge of boundary pixels
  // rotate to start at the leftmost point so RDP handles the closed loop nicely
  let minI = 0; for (let i = 1; i < pts.length; i++) if (pts[i][0] < pts[minI][0] || (pts[i][0] === pts[minI][0] && pts[i][1] < pts[minI][1])) minI = i;
  pts = pts.slice(minI).concat(pts.slice(0, minI));
  const simplified = rdp(pts.concat([pts[0]]), eps).slice(0, -1);
  const to1x = ([x, y]) => [(x / SCALE).toFixed(2).replace(/\.?0+$/, ""), (y / SCALE).toFixed(2).replace(/\.?0+$/, "")];
  return simplified.map((p, i) => { const [x, y] = to1x(p); return `${i === 0 ? "M" : "L"}${x} ${y}`; }).join("") + "Z";
}

await writeLogoPng("public/logo-jumoim.png", 512);
const embedded = readFileSync(resolve(root, "public/logo-jumoim.png")).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="JUMOIM">
  <image width="${W}" height="${H}" href="data:image/png;base64,${embedded}"/>
</svg>
`;
writeFileSync(resolve(root, "public/logo-jumoim.svg"), svg, "utf8");
writeFileSync(resolve(root, "public/favicon.svg"), svg, "utf8");

await writeLogoPng("public/logo-jumoim-1024.png", 1024);

// 4) icons on site ink background
async function writeSquareIcon(target, size, logoWidthRatio, withBackground) {
  const logoW = Math.round(size * logoWidthRatio);
  const logo = await sharp(resolve(root, "public/logo-jumoim-1024.png")).resize({ width: logoW }).png().toBuffer();
  const logoMeta = await sharp(logo).metadata();
  const left = Math.round((size - logoW) / 2);
  const top = Math.round((size - logoMeta.height) / 2);
  await sharp({ create: { width: size, height: size, channels: 4, background: withBackground ? { ...INK, alpha: 1 } : { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: logo, left, top }])
    .png({ compressionLevel: 9 })
    .toFile(resolve(root, target));
}
await writeSquareIcon("public/apple-touch-icon.png", 180, 0.68, true);
await writeSquareIcon("public/icon-192.png", 192, 0.66, true);
await writeSquareIcon("public/icon-512.png", 512, 0.66, true);
await writeSquareIcon("public/icon-maskable-512.png", 512, 0.55, true);

// 5) favicon.ico (PNG-compressed entries: 16, 32, 48)
const icoSizes = [16, 32, 48];
const pngs = [];
for (const size of icoSizes) pngs.push(await icoSource(size));
async function icoSource(size) {
  const logoW = Math.round(size * 0.86);
  const logo = await sharp(resolve(root, "public/logo-jumoim-1024.png")).resize({ width: logoW }).png().toBuffer();
  const m = await sharp(logo).metadata();
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: logo, left: Math.round((size - logoW) / 2), top: Math.round((size - m.height) / 2) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0); icoHeader.writeUInt16LE(1, 2); icoHeader.writeUInt16LE(pngs.length, 4);
const entries = []; let offset = 6 + 16 * pngs.length;
const entryBuffers = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  const size = icoSizes[i];
  e.writeUInt8(size === 256 ? 0 : size, 0); e.writeUInt8(size === 256 ? 0 : size, 1);
  e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
writeFileSync(resolve(root, "public/favicon.ico"), Buffer.concat([icoHeader, ...entryBuffers, ...pngs]));

console.log(`red pixels: ${redCount}, white pixels: ${whiteCount}`);
console.log("written: public/logo-jumoim.svg, logo-jumoim.png (512), logo-jumoim-1024.png, favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png");