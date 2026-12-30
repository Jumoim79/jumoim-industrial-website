# 图片来源与处理记录（Image sources & processing）

站点所有图片都是**本地文件**（`public/images/**`，webp），运行时不请求任何外部图床。

## 第一轮：Unsplash 实拍（27 张，2026-12-29）

- 来源：Unsplash（https://unsplash.com ），许可 [Unsplash License](https://unsplash.com/license)：可商用、无需署名。
- 方式：`scripts/fetch-images.mjs` 按 `photo-id` 从 `images.unsplash.com` 裁剪下载 → sharp 转 webp（q78）。可用 `npm run images:fetch` 复现；如需代理 `$env:IMAGE_PROXY='http://127.0.0.1:7899'`。
- 注意：搜索页里 `premium_photo-…`（Unsplash+ 付费图）不可用（CDN 返回 404），脚本/筛选已排除。

## 第二轮：按主题修正（12 张，2026-12-29）

用户指出部分首轮选图主题不符（如旧档案照片、像教室的车间、白色渲染图、过暗的图）。改用本地 `D:\图` 里的原始素材（AI 生成/设计稿）11 张 + 1 张新的 Unsplash 实拍，并统一做了**色彩/清晰度处理**：

- 降低饱和度（`modulate({saturation: 0.8–0.9})`），修正首轮「偏蓝/偏绿/过艳」以及渲染图颜色过饱和的问题；
- cover 裁切到站点需要的尺寸；放大超过 1.05× 时加 `sharpen()` 提升清晰度；
- 对比图（随形冷却 vs 传统冷却）采用**白底等比留白**（extend）而不是裁掉两侧，保证两张切面图都完整；
- 输出统一为 webp q78，文件名不变，页面代码零改动。

复现：`node scripts/fix-images2.mjs`（源图需存在于 `D:\图\`；Unsplash 项会临时下载到 `scripts/.image-tmp` 后自动清理）。

| 站点文件 | 尺寸 | 处理 | 颜色 | 来源 / 说明 |
| --- | --- | --- | --- | --- |
| `/images/home/plastic-mold-home.webp` | 1200×750 | ×1.33 放大+锐化 | 饱和 ×0.82 | Two injection-mold halves with moulded parts (D:\图\plastic-mold-main.webp) |
| `/images/home/conformal-cooling-home.webp` | 1200×750 | ×1.33 放大+锐化 | 饱和 ×0.8 | Conformal cooling channel cutaway render (D:\图\conformal-cooling-home.webp) |
| `/images/home/metal-mold-home.webp` | 1200×750 | ×1.33 放大+锐化 | 饱和 ×0.85 | Stamping die set render (D:\图\metal-mold-home.webp) |
| `/images/home/cnc-machining-home.webp` | 1200×750 | 原生/裁切 | 饱和 ×0.95 | CNC machining centre spindle and tool changer (D:\图\image.jpg) |
| `/images/home/quality-control-home.webp` | 1200×750 | ×1.33 放大+锐化 | 饱和 ×0.85 | CMM touch probe inspecting a machined part (D:\图\quality-control-home.webp) |
| `/images/home/metal-3d-printing-home.webp` | 1200×750 | ×1.33 放大+锐化 | 饱和 ×0.9 | Metal-printed lattice part (D:\图\metal-3d-printing-home.webp) |
| `/images/services/plastic-mold-main.webp` | 1600×1100 | 原生/裁切 | 饱和 ×0.85 | Injection mold sets on the toolroom bench (D:\图\hero-mold.jpg) |
| `/images/services/conformal-cooling-main.webp` | 1600×1100 | 原生/裁切 | 饱和 ×0.8 | Conventional vs conformal cooling cutaway comparison (D:\图\conformal-cooling.webp) |
| `/images/services/metal-3d-printing-main.webp` | 1600×1100 | ×1.33 放大+锐化 | 饱和 ×0.85 | LPBF-printed metal lattice components (D:\图\metal-3d-printing-main-1.webp) |
| `/images/factory/factory.webp` | 1600×1000 | 原生/裁切 | 饱和 ×0.82 | CNC machine shop aisle (D:\图\factory.jpg) |
| `/images/cases/case-03-cover.webp` | 1200×750 | 原生/裁切 | 饱和 ×0.85 | 5-axis rotary table machining a housing (D:\图\case-03-cover.webp) |
| `/images/cases/automotive_conformal_cooling_mold_case_study/challenge.webp` | 1200×750 | 原生/裁切 | 饱和 ×1 | Operator setting up an industrial machine (Unsplash photo-1598299803204-b73796f43289) |

## Logo（品牌标志）

- 来源：用户提供 `聚模LOGo_1_.png`（262×245，白底、红 #c71516 六边形 + 白色字母、边缘带粉色压缩噪点）。已保存原始件至 `assets/brand/jumoim-logo-source.png`。
- 处理脚本：`node scripts/build-logo.mjs`（`--source=<png>`）：6× Lanczos 放大 → 像素分类（红/白/透明）→ 红色统一归一为 **#c71516**、白色归一为纯白、六边形以外全透明（红像素凸包判定内部）→ 再缩小生成抗锯齿位图。
- 产物：`public/logo-jumoim.png`（512）、`logo-jumoim-1024.png`、`favicon.ico`（16/32/48 PNG 内嵌 ICO）、`apple-touch-icon.png`（180，ink 底）、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`（后三者用于 PWA manifest）。
- 站点强调色同步改为品牌红：`--color-accent: #c71516`（悬停 `#9e1011`）。
