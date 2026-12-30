/**
 * Submits all sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 * Google does not use IndexNow — use Search Console there (see docs/SEO_SUBMISSION_GUIDE.md).
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs                 # reads ./out/sitemap.xml (run `npm run build:static` first)
 *   node scripts/indexnow-submit.mjs --sitemap=https://www.jumoim.com/sitemap.xml
 *   node scripts/indexnow-submit.mjs --dry-run
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sitemapArg = args.find((a) => a.startsWith("--sitemap="))?.split("=").slice(1).join("=");

const host = "www.jumoim.com";
const keyFile = readdirSync(resolve(root, "public")).find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) {
  console.error("No IndexNow key file (32 hex chars .txt) found in public/.");
  process.exit(1);
}
const key = readFileSync(resolve(root, "public", keyFile), "utf8").trim();

let xml;
if (sitemapArg && /^https?:/.test(sitemapArg)) {
  const response = await fetch(sitemapArg);
  if (!response.ok) {
    console.error(`Could not fetch ${sitemapArg}: HTTP ${response.status}`);
    process.exit(1);
  }
  xml = await response.text();
} else {
  const local = sitemapArg ? resolve(root, sitemapArg) : resolve(root, "out", "sitemap.xml");
  if (!existsSync(local)) {
    console.error(`Sitemap not found at ${local}. Run "npm run build:static" first, or pass --sitemap=<url|path>.`);
    process.exit(1);
  }
  xml = readFileSync(local, "utf8");
}

const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) {
  console.error("No <loc> entries found in the sitemap.");
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${keyFile}`,
  urlList: urls,
};

console.log(`IndexNow: ${urls.length} URLs, key file https://${host}/${keyFile}`);
if (dryRun) {
  console.log(JSON.stringify(payload, null, 2).slice(0, 1200) + "\n… (dry run, nothing sent)");
  process.exit(0);
}

const endpoint = "https://api.indexnow.org/indexnow";
const response = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
console.log(`POST ${endpoint} -> HTTP ${response.status} ${response.statusText}`);
if (!response.ok) {
  console.error((await response.text()).slice(0, 500));
  process.exit(1);
}