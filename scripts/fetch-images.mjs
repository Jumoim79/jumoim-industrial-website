/**
 * Downloads curated Unsplash photos (Unsplash License: free for commercial use, no attribution required)
 * into public/images as local .webp files, replacing the previous images in place (same file names,
 * so no code changes are required).
 *
 * Usage: node scripts/fetch-images.mjs [--only=<substring>]
 * Optional proxy: set env IMAGE_PROXY=http://127.0.0.1:7899
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync, rmSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tmpDir = resolve(root, "scripts", ".image-tmp");
mkdirSync(tmpDir, { recursive: true });
const proxy = process.env.IMAGE_PROXY;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) JUMOIM-website-builder/1.0";

/** role -> [file, unsplash photo id, width, height] */
const plan = [
  ["public/images/home/hero-mold.webp", "photo-1787039467622-ddec5c24320c", 1600, 1200, "CNC machines and metalworking tools in a bright industrial manufacturing workshop"],
  ["public/images/home/plastic-mold-home.webp", "photo-1676646606766-f8325cac7faf", 1200, 750, "Close-up of a steel mold / tooling block"],
  ["public/images/home/metal-mold-home.webp", "photo-1738162837340-da3e7a323a09", 1200, 750, "Operator working at a sheet-metal machine in a factory"],
  ["public/images/home/production-home.webp", "photo-1647427060118-4911c9821b82", 1200, 750, "Factory floor filled with machines"],
  ["public/images/home/conformal-cooling-home.webp", "photo-1769147339214-076740872485", 1200, 750, "Two metal mechanical parts on engineering blueprints"],
  ["public/images/home/cnc-machining-home.webp", "photo-1666634157070-6fd830fb5672", 1200, 750, "Metal rod in a lathe chuck being machined"],
  ["public/images/home/metal-3d-printing-home.webp", "photo-1642969164999-979483e21601", 1200, 750, "Close-up of an additive manufacturing machine with blue light"],
  ["public/images/home/quality-control-home.webp", "photo-1581092160562-40aa08e78837", 1200, 750, "Caliper measuring technical engineering drawings"],
  ["public/images/services/plastic-mold-main.webp", "photo-1777464375799-768774f30542", 1600, 1100, "Industrial factory interior with machinery"],
  ["public/images/services/conformal-cooling-main.webp", "photo-1606337321936-02d1b1a4d5ef", 1600, 1100, "Assorted precision metal gears and machined parts"],
  ["public/images/services/metal-mold-main.webp", "photo-1701788607416-f1b5dd5a09ec", 1600, 1100, "Batch of stamped metal parts"],
  ["public/images/services/cnc-machining-main.webp", "photo-1717386255773-1e3037c81788", 1600, 1100, "Large CNC machine in a manufacturing hall"],
  ["public/images/services/metal-3d-printing-main.webp", "photo-1638959492386-f9a68d55c374", 1600, 1100, "Close-up of a metal additive manufacturing machine"],
  ["public/images/services/production-main.webp", "photo-1496247749665-49cf5b1022e9", 1600, 1100, "Interior of a large industrial factory"],
  ["public/images/services/quality-control-main.webp", "photo-1758873263563-5ba4aa330799", 1600, 1100, "Digital caliper measuring a machined metal part"],
  ["public/images/factory/factory.webp", "photo-1589793463357-5fb813435467", 1600, 1000, "Workers in blue uniforms at an assembly line in a large factory"],
  ["public/images/cases/case-01-cover.webp", "photo-1730705788367-dbd288c40ee7", 1200, 750, "Factory hall filled with machines"],
  ["public/images/cases/case-02-cover.webp", "photo-1697698532634-ea59b636ccea", 1200, 750, "Steel coils lined up in a warehouse"],
  ["public/images/cases/case-03-cover.webp", "photo-1723632670536-e3104577a19c", 1200, 750, "Machined metal parts on a workbench"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/hero.webp", "photo-1740209475472-aa7d280f7452", 1200, 750, "Machine cutting a piece of metal"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/challenge.webp", "photo-1764037047390-b64587b70c76", 1200, 750, "Machinist working on a lathe in a workshop"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/engineering.webp", "photo-1581094488379-6a10d04c0f04", 1200, 750, "Engineers discussing a technical drawing at a table"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/process.webp", "photo-1764114235891-66ff86abaf87", 1200, 750, "Industrial laser cutter working on metal sheet"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/result.webp", "photo-1769971361854-9e0927a2d8dc", 1200, 750, "Close-up of intricate metal parts and gears"],
  ["public/images/ai/case001_detail.webp", "photo-1715433675788-9e0fb059d928", 1200, 750, "Close-up of precision metal discs"],
  ["public/images/ai/case001_engineering.webp", "photo-1764740093413-0faeb443f764", 1200, 750, "Hands holding glasses over design blueprints"],
  ["public/images/ai/case001_technical.webp", "photo-1486262715619-67b85e0b08d3", 1200, 750, "Detailed engine component on a dark background"],
];

const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];
const rows = [];
let failed = 0;

for (const [file, id, w, h, subject] of plan) {
  if (only && !file.includes(only)) continue;
  const target = resolve(root, file);
  const tmp = resolve(tmpDir, id + ".jpg");
  const url = `https://images.unsplash.com/${id}?fm=jpg&fit=crop&crop=entropy&w=${w}&h=${h}&q=82`;
  const args = ["-sSL", "-m", "180", "-A", UA, "-o", tmp];
  if (proxy) args.push("-x", proxy);
  args.push(url);
  try {
    if (!existsSync(tmp)) execFileSync("curl", args, { stdio: "pipe" });
    const srcSize = statSync(tmp).size;
    if (srcSize < 8000) throw new Error(`suspiciously small download (${srcSize} bytes)`);
    await sharp(tmp).rotate().webp({ quality: 78, effort: 4 }).toFile(target + ".new");
    execFileSync(process.platform === "win32" ? "cmd" : "mv", process.platform === "win32" ? ["/c", "move", "/y", target + ".new", target] : ["-f", target + ".new", target], { stdio: "pipe" });
    const size = Math.round(statSync(target).size / 1024);
    rows.push(`| \`${file.replace("public", "")}\` | ${w}×${h} | ${size} KB | \`${id}\` | ${subject} |`);
    console.log(`ok   ${file}  ${size} KB`);
  } catch (error) {
    failed++;
    console.log(`FAIL ${file}: ${error.message}`);
  }
}

const md = [
  "# 图片来源清单（Image sources）",
  "",
  "本站所有图片均为本地文件（`public/images/**`），页面运行时不请求任何外部图床。",
  "",
  "来源：**Unsplash**（https://unsplash.com ），遵循 [Unsplash License](https://unsplash.com/license) ：可免费用于商业与非商业用途，无需署名（我们仍在此处记录来源以便追溯）。",
  "",
  "下载方式：`https://images.unsplash.com/<photo-id>?fm=jpg&fit=crop&crop=entropy&w=<宽>&h=<高>&q=82`，随后用 sharp 转换为 webp（quality 78）写入目标路径；文件名保持不变，页面代码无需改动。",
  "",
  "复现脚本：`node scripts/fetch-images.mjs`（可加 `--only=<路径片段>` 单独重下；如需代理：`$env:IMAGE_PROXY='http://127.0.0.1:7899'`）。",
  "",
  "| 站点文件 | 裁剪尺寸 | 大小 | Unsplash photo id | 题材 |",
  "| --- | --- | --- | --- | --- |",
  ...rows,
  "",
  `生成时间：${new Date().toISOString()}`,
  "",
];
writeFileSync(resolve(root, "docs/IMAGE_SOURCES.md"), md.join("\n"), "utf8");
console.log(`\ndone. failed=${failed}, files=${rows.length}`);
process.exit(failed ? 1 : 0);