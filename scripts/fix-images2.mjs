/**
 * Second-pass image fixes: uses the on-topic source material in D:\图 (colour-polished, re-cropped to the
 * sizes the site needs) plus modern Unsplash photos where the first Unsplash pick was off-subject.
 *
 * Usage: node scripts/fix-images2.mjs
 */
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tmp = resolve(root, "scripts/.image-tmp");
mkdirSync(tmp, { recursive: true });
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) JUMOIM-website-builder/1.0";

const plan = [
  // [target, source, sourceKind, w, h, mode, saturation, note]
  ["public/images/home/plastic-mold-home.webp", "plastic-mold-main.webp", "ditu", 1200, 750, "cover", 0.82, "Two injection-mold halves with moulded parts (D:\\图\\plastic-mold-main.webp)"],
  ["public/images/home/conformal-cooling-home.webp", "conformal-cooling-home.webp", "ditu", 1200, 750, "cover", 0.8, "Conformal cooling channel cutaway render (D:\\图\\conformal-cooling-home.webp)"],
  ["public/images/home/metal-mold-home.webp", "metal-mold-home.webp", "ditu", 1200, 750, "cover", 0.85, "Stamping die set render (D:\\图\\metal-mold-home.webp)"],
  ["public/images/home/cnc-machining-home.webp", "image.jpg", "ditu", 1200, 750, "cover", 0.95, "CNC machining centre spindle and tool changer (D:\\图\\image.jpg)"],
  ["public/images/home/quality-control-home.webp", "quality-control-home.webp", "ditu", 1200, 750, "cover", 0.85, "CMM touch probe inspecting a machined part (D:\\图\\quality-control-home.webp)"],
  ["public/images/home/metal-3d-printing-home.webp", "metal-3d-printing-home.webp", "ditu", 1200, 750, "cover", 0.9, "Metal-printed lattice part (D:\\图\\metal-3d-printing-home.webp)"],
  ["public/images/services/plastic-mold-main.webp", "hero-mold.jpg", "ditu", 1600, 1100, "cover", 0.85, "Injection mold sets on the toolroom bench (D:\\图\\hero-mold.jpg)"],
  ["public/images/services/conformal-cooling-main.webp", "conformal-cooling.webp", "ditu", 1600, 1100, "extend", 0.8, "Conventional vs conformal cooling cutaway comparison (D:\\图\\conformal-cooling.webp)"],
  ["public/images/services/metal-3d-printing-main.webp", "metal-3d-printing-main-1.webp", "ditu", 1600, 1100, "cover", 0.85, "LPBF-printed metal lattice components (D:\\图\\metal-3d-printing-main-1.webp)"],
  ["public/images/factory/factory.webp", "factory.jpg", "ditu", 1600, 1000, "cover", 0.82, "CNC machine shop aisle (D:\\图\\factory.jpg)"],
  ["public/images/cases/case-03-cover.webp", "case-03-cover.webp", "ditu", 1200, 750, "cover", 0.85, "5-axis rotary table machining a housing (D:\\图\\case-03-cover.webp)"],
  ["public/images/cases/automotive_conformal_cooling_mold_case_study/challenge.webp", "photo-1598299803204-b73796f43289", "unsplash", 1200, 750, "cover", 1.0, "Operator setting up an industrial machine (Unsplash photo-1598299803204-b73796f43289)"],
];

let failed = 0;
const rows = [];
for (const [target, sourceName, kind, w, h, mode, sat, note] of plan) {
  try {
    let input;
    if (kind === "ditu") {
      input = resolve("D:/图", sourceName);
      if (!existsSync(input)) throw new Error(`source missing: ${input}`);
    } else {
      input = resolve(tmp, sourceName + ".jpg");
      if (!existsSync(input)) {
        execFileSync("curl", ["-sSL", "-m", "120", "-A", UA, "-o", input, `https://images.unsplash.com/${sourceName}?fm=jpg&q=85&w=1600`], { stdio: "pipe" });
      }
      const head = execFileSync("node", ["-e", `const s=require('fs').statSync(process.argv[1]).size;process.stdout.write(String(s))`, input]).toString();
      if (Number(head) < 8000) throw new Error(`unsplash download too small (${head} bytes)`);
    }
    const meta = await sharp(input).metadata();
    const scale = w / meta.width;
    let pipeline = sharp(input).rotate();
    if (sat !== 1) pipeline = pipeline.modulate({ saturation: sat });
    if (mode === "extend") {
      const fitted = await pipeline.resize({ width: w }).toBuffer();
      const fm = await sharp(fitted).metadata();
      const padTop = Math.max(0, Math.round((h - fm.height) / 2));
      pipeline = sharp({ create: { width: w, height: h, channels: 3, background: { r: 255, g: 255, b: 255 } } }).composite([{ input: fitted, left: 0, top: padTop }]);
      pipeline = pipeline.png();
    } else {
      pipeline = pipeline.resize(w, h, { fit: "cover", position: "centre" });
    }
    if (scale > 1.05) pipeline = pipeline.sharpen({ sigma: 0.55 + (scale - 1) * 0.45 });
    await pipeline.webp({ quality: 78, effort: 4 }).toFile(resolve(root, target));
    rows.push(`| \`${target.replace("public", "")}\` | ${w}×${h} | ${scale > 1.05 ? "×" + scale.toFixed(2) + " 放大+锐化" : "原生/裁切"} | 饱和 ×${sat} | ${note} |`);
    console.log(`ok   ${target}  (${w}x${h}, scale ${scale.toFixed(2)})`);
  } catch (error) {
    failed++;
    console.log(`FAIL ${target}: ${error.message}`);
  }
}
rmSync(tmp, { recursive: true, force: true });

writeFileSync(
  resolve(root, "docs/IMAGE_SOURCES.md"),
  [
    "# 图片来源与处理记录（Image sources & processing）",
    "",
    "站点所有图片都是**本地文件**（`public/images/**`，webp），运行时不请求任何外部图床。",
    "",
    "## 第一轮：Unsplash 实拍（27 张，2026-12-29）",
    "",
    "- 来源：Unsplash（https://unsplash.com ），许可 [Unsplash License](https://unsplash.com/license)：可商用、无需署名。",
    "- 方式：`scripts/fetch-images.mjs` 按 `photo-id` 从 `images.unsplash.com` 裁剪下载 → sharp 转 webp（q78）。可用 `npm run images:fetch` 复现；如需代理 `$env:IMAGE_PROXY='http://127.0.0.1:7899'`。",
    "- 注意：搜索页里 `premium_photo-…`（Unsplash+ 付费图）不可用（CDN 返回 404），脚本/筛选已排除。",
    "",
    "## 第二轮：按主题修正（12 张，2026-12-29）",
    "",
    "用户指出部分首轮选图主题不符（如旧档案照片、像教室的车间、白色渲染图、过暗的图）。改用本地 `D:\\图` 里的原始素材（AI 生成/设计稿）11 张 + 1 张新的 Unsplash 实拍，并统一做了**色彩/清晰度处理**：",
    "",
    "- 降低饱和度（`modulate({saturation: 0.8–0.9})`），修正首轮「偏蓝/偏绿/过艳」以及渲染图颜色过饱和的问题；",
    "- cover 裁切到站点需要的尺寸；放大超过 1.05× 时加 `sharpen()` 提升清晰度；",
    "- 对比图（随形冷却 vs 传统冷却）采用**白底等比留白**（extend）而不是裁掉两侧，保证两张切面图都完整；",
    "- 输出统一为 webp q78，文件名不变，页面代码零改动。",
    "",
    "复现：`node scripts/fix-images2.mjs`（源图需存在于 `D:\\图\\`；Unsplash 项会临时下载到 `scripts/.image-tmp` 后自动清理）。",
    "",
    "| 站点文件 | 尺寸 | 处理 | 颜色 | 来源 / 说明 |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
    "## Logo（品牌标志）",
    "",
    "- 来源：用户提供 `聚模LOGo_1_.png`（262×245，白底、红 #c71516 六边形 + 白色字母、边缘带粉色压缩噪点）。已保存原始件至 `assets/brand/jumoim-logo-source.png`。",
    "- 处理脚本：`node scripts/build-logo.mjs`（`--source=<png>`）：6× Lanczos 放大 → 像素分类（红/白/透明）→ 红色统一归一为 **#c71516**、白色归一为纯白、六边形以外全透明（红像素凸包判定内部）→ 再缩小生成抗锯齿位图。",
    "- 产物：`public/logo-jumoim.png`（512）、`logo-jumoim-1024.png`、`favicon.ico`（16/32/48 PNG 内嵌 ICO）、`apple-touch-icon.png`（180，ink 底）、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`（后三者用于 PWA manifest）。",
    "- 站点强调色同步改为品牌红：`--color-accent: #c71516`（悬停 `#9e1011`）。",
    "",
  ].join("\n"),
  "utf8"
);
console.log(`\ndone. failed=${failed}, files=${rows.length}`);
process.exit(failed ? 1 : 0);