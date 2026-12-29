/**
 * Validates that every locale content file mirrors the English master:
 * same keys, same array lengths, no empty strings, valid JSON.
 * Usage: node scripts/validate-content.mjs [locale ...]
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const locales = ["en", "zh", "de", "fr", "ja", "ko", "es", "it", "nl", "pt", "sv"];
const targets = process.argv.slice(2).length ? process.argv.slice(2) : locales;

function load(kind, locale) {
  const file = resolve(root, "src/content", kind, `${locale}.json`);
  if (!existsSync(file)) return { file, error: "missing file" };
  try {
    return { file, data: JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")) };
  } catch (error) {
    return { file, error: `invalid JSON: ${error.message}` };
  }
}

function compare(base, other, path, problems) {
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) return problems.push(`${path}: expected array`);
    if (base.length !== other.length)
      return problems.push(`${path}: array length ${other.length}, expected ${base.length}`);
    base.forEach((item, index) => compare(item, other[index], `${path}[${index}]`, problems));
    return;
  }
  if (base && typeof base === "object") {
    if (!other || typeof other !== "object" || Array.isArray(other))
      return problems.push(`${path}: expected object`);
    for (const key of Object.keys(base)) {
      if (!(key in other)) problems.push(`${path}.${key}: missing`);
      else compare(base[key], other[key], `${path}.${key}`, problems);
    }
    for (const key of Object.keys(other)) {
      if (!(key in base)) problems.push(`${path}.${key}: unexpected key`);
    }
    return;
  }
  if (typeof other !== "string") return problems.push(`${path}: expected string`);
  if (!other.trim()) problems.push(`${path}: empty string`);
}

let failed = false;
for (const kind of ["site", "cases"]) {
  const en = load(kind, "en");
  if (en.error) {
    console.error(`EN master unreadable (${kind}): ${en.error}`);
    process.exit(1);
  }
  for (const locale of targets) {
    const current = load(kind, locale);
    if (current.error) {
      failed = true;
      console.error(`✗ ${kind}/${locale}: ${current.error}`);
      continue;
    }
    const problems = [];
    compare(en.data, current.data, kind, problems);
    if (problems.length) {
      failed = true;
      console.error(`✗ ${kind}/${locale}: ${problems.length} problem(s)`);
      problems.slice(0, 25).forEach((problem) => console.error(`   - ${problem}`));
    } else {
      console.log(`✓ ${kind}/${locale}`);
    }
  }
}
process.exit(failed ? 1 : 0);