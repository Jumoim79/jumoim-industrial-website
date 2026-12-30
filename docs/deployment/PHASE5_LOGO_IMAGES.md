# Phase 5 — 真实 Logo 落地 + 图片二次修正（本地，未触碰 main / Production / DNS）

日期：2026-12-29

## 1. Logo（按用户提供的 聚模LOGo_1_.png）

源件问题：262×245、白底不透明、红色不均（#cc1111 / #cc0000 / #cc0011 混用）、边缘带粉色压缩噪点。

处理脚本 `scripts/build-logo.mjs`（原始件存入 `assets/brand/jumoim-logo-source.png`）：

1. 6× Lanczos 放大后逐像素分类：红（`r>150 且 r-max(g,b)>55`）/ 白 / 外；
2. 白色笔画与外白底相连 → 用**红色像素凸包**判定"六边形内部"，内部非红像素 = 白色字母，外部 = 透明；
3. 颜色归一：所有红色统一为 **#c71516**（由原图实测均值 rgb(199,21,22)），白色统一纯白；
4. 缩小输出抗锯齿位图（510px / 1024px）与各尺寸图标。

产物（`public/`）：`logo-jumoim.png`(512)、`logo-jumoim-1024.png`、`favicon.ico`（16/32/48 三尺寸 PNG 内嵌 ICO）、`apple-touch-icon.png`(180, ink 底)、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`。
已删除旧的错误 `favicon.svg`（内容是蓝色 "JUMOIM" 文本）与手绘 SVG 占位标记；尝试过 SVG 自动描摹与内嵌位图 SVG，前者路径不稳、后者被浏览器 `<img>` 安全策略禁止，故统一改用 PNG/ICO。**注意：如需真矢量 SVG，请提供原始 AI/EPS/SVG 文件。**

站点接入：`src/components/site/Logo.tsx` 改为渲染 `/logo-jumoim.png`（next/image，含 `priority`）；`layout.tsx` 图标 metadata、`manifest.ts` 图标、`company.ts` 的 `logoPath` 同步更新。

色彩统一：站点强调色由橙色 `#e85c1a` 改为**品牌红 `#c71516`**（悬停 `#9e1011`）；`not-found.tsx` 硬编码颜色一并对齐。

## 2. 图片二次修正（12 张）

按截图审阅 27 张首轮图片后，发现主题偏差：`challenge` 是泛黄老档案照、`factory` 像教室、`case-03-cover` 是白色渲染图、`cnc-machining-home` 过暗且不明确、`quality-control-home` 是记笔记、`conformal-cooling-*` 不体现水路、`metal-mold-home` 过暗等。

处理脚本 `scripts/fix-images2.mjs`：

- 11 张改用 `D:\图` 原始设计素材（主题精确：两瓣注塑模、随形冷却切面渲染、冲压模座、CNC 主轴刀库、三坐标测头检测、金属打印点阵件、模具工作台、模架对比图、LPBF 打印件、CNC 车间、五轴转台加工）；
- 1 张（challenge）换成新的 Unsplash 现代工厂操作员实拍（`photo-1598299803204-b73796f43289`）；
- 统一**色彩/清晰度处理**：降饱和（`modulate saturation 0.8–0.95`）解决渲染图过艳与首轮偏蓝偏绿；cover 裁切到站点尺寸；放大 >1.05× 时加 `sharpen()`；对比图用白底等比留白（extend）避免裁掉两侧；输出 webp q78、文件名不变；
- 明细见 `docs/IMAGE_SOURCES.md`（含每张的来源、尺寸、处理方式）。

## 3. 验证

- `npx eslint src` 0 问题；`npm run build` 通过（SSG 11 语种 + 6 案例 + /admin + /api/admin/*）。
- 运行预览：`/en`、`/en/plastic-mold`、`/en/conformal-cooling-mold`、案例详情均 200；`/favicon.ico`、`/logo-jumoim.png`、`/manifest.webmanifest`（已修 middleware 让 webmanifest 不被语言重定向）200。
- 截图确认：页头显示真实红色六边形 Logo + JUMOIM 字标；CTA 为品牌红；首页卡片图片全部加载（`broken=0`）；27 张缩略图总览确认主题正确。
- 顺带修复：`src/middleware.ts` 的 `PUBLIC_FILE` 增加 `webmanifest`（否则 `/manifest.webmanifest` 会被 308 到 `/en/...`）。

## 4. 提交

推送到 `new-site` 分支；`main` 未动、未触发 Vercel、未改 DNS。（GitHub 私有化 / Vercel Git 连接 / Preview 仍是之前报告里待业主在浏览器处理的事项。）