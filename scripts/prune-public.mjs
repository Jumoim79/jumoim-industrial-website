/**
 * Moves public assets that are not referenced anywhere in src/ or config into
 * _archive/legacy-site-2026/public-unused/ (never deletes them).
 * Usage: node scripts/prune-public.mjs [--apply]
 */
import { readdirSync, readFileSync, statSync, mkdirSync, renameSync, existsSync } from "node:fs";
import { resolve, dirname, relative, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const apply = process.argv.includes("--apply");

function walk(dir, filter, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, acc);
    else if (filter(full)) acc.push(full);
  }
  return acc;
}

const sourceFiles = walk(join(root, "src"), (f) => /\.(ts|tsx|json|mjs|js)$/.test(f));

let corpus = "";
for (const file of sourceFiles) corpus += readFileSync(file, "utf8");

// assets that must always stay
const alwaysKeep = new Set([
  "favicon.ico",
  "favicon.svg",
  "logo-jumoim.svg",
  "robots.txt",
  "sitemap.xml",
]);

const publicDir = join(root, "public");
const assets = walk(publicDir, () => true);
const archiveBase = join(root, "_archive", "legacy-site-2026", "public-unused");

const unused = [];
for (const asset of assets) {
  const rel = relative(publicDir, asset).replaceAll("\\", "/");
  if (alwaysKeep.has(rel)) continue;
  if (corpus.includes(`/${rel}`) || corpus.includes(rel)) continue;
  unused.push(rel);
}

let bytes = 0;
for (const rel of unused) bytes += statSync(join(publicDir, rel)).size;

console.log(`unused public assets: ${unused.length} files, ${(bytes / 1048576).toFixed(1)} MB`);
for (const rel of unused) console.log("  - " + rel);

if (apply) {
  for (const rel of unused) {
    const from = join(publicDir, rel);
    const to = join(archiveBase, rel);
    if (!existsSync(dirname(to))) mkdirSync(dirname(to), { recursive: true });
    renameSync(from, to);
  }
  console.log(`\nmoved ${unused.length} files to _archive/legacy-site-2026/public-unused/`);
} else {
  console.log("\n(dry run — add --apply to move them)");
}