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

## 第三轮：按业主截图反馈修正（3 张 + 缓存刷新）

问题来源：业主截图里的「随形水路」与「质量」区块仍是第一轮图片 —— 浏览器对 `/_next/image?url=…` 做了缓存，URL 没变所以没刷新；另外 `case-02-cover`（钢卷）主题不符。

处理（`scripts/fix-images3.mjs`）：

| 站点文件 | 处理 |
| --- | --- |
| `home/conformal-cooling-home.webp` | 业主指定的「传统冷却 vs 随形水路」双联剖切对照图（`D:\图\conformal-cooling.webp`）：分别裁出左右两幅，等比并排合成到 1600×900 白底画布（保留红色水路颜色）；首页该区块图片框由 4:3 改为 **16:9**、去掉 `grayscale`、减淡叠加渐变，使对比图完整清晰 |
| `services/conformal-cooling-main.webp` | 单幅剖切渲染（`D:\图\conformal-cooling-home.webp`），裁切到 1600×1100 并锐化，避免深色页头出现白底上下留白 |
| `cases/case-02-cover.webp` | 连续冲压模三维图（`D:\图\case-02-cover.webp`），替换原来的黑白钢卷照片 |

**缓存刷新**：所有 `/images/**.webp` 引用统一追加 `?v=4`（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`）；图标追加 `?v=2`（`layout.tsx`、`manifest.ts`）。Next/Image 会按新的 `url` 参数重新优化，浏览器也会重新下载 —— 以后替换同名图片时把版本号 +1 即可。

质量区块（首页「可测量、可记录、可追溯」）在第二轮已换成 `D:\图\quality-control-home.webp`（三坐标测头检测），本次因缓存刷新才真正显示出来。

## 第四轮：按业主截图反馈修正（2 张）

| 站点文件 | 新图 | 说明 |
| --- | --- | --- |
| `services/production-main.webp`（制造能力总览页头图） | `D:\图\production-main.webp` | 注塑模具车间（绿色环氧地面 + 成排注塑机），替换原来的暗光钢厂照片 |
| `services/quality-control-main.webp`（质量页头图） | `D:\图\quality-control.webp` | 三坐标/影像测头检测铝合金加工件（「三次元」），替换原来手拿卡尺的照片 |

脚本：`scripts/fix-images4.mjs`（降饱和 0.85/0.9 + cover 裁切到 1600×1100 + 放大时锐化）。
缓存版本同步从 `?v=4` 提升到 **`?v=5`**（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`），浏览器会重新拉取新图。

## 第五轮：按业主截图反馈修正（4 张图片 + 定位文案）

| 位置 | 新图 | 说明 |
| --- | --- | --- |
| `services/metal-mold-main.webp`（精密五金模具页头图） | `D:\图\metal-mold.webp` | 精密冲压模架（导柱＋模板），替换原来的粗糙冲压件堆叠照 |
| `cases/case-01-cover.webp`（八腔热流道模具案例封面） | `D:\图\case-01-cover.webp` | 八腔模具型腔板（8 个型芯清晰可见），与案例内容对应（原为注塑机车间照） |
| `ai/case001_technical.webp`（金属打印型芯镶件案例封面） | `D:\图\metal-3d-printing-main-1.webp` | LPBF 金属打印点阵件，与「金属 3D 打印」案例对应（原为汽车发动机皮带照） |
| `services/metal-3d-printing-main.webp`（金属 3D 打印页头图） | Unsplash `photo-1638959492386-f9a68d55c374` | 金属增材设备近景（深色调，适合深色页头），避免与案例封面重复 |

脚本：`scripts/fix-images5.mjs`。缓存版本 `?v=5` → **`?v=6`**（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`）。

### 文案定位修正（「不只是模具厂，而是精密制造 / 精密件服务商」）

- `pages.about.hero.title`（11 语种）：
  - en: “A precision manufacturing partner that works the way European buyers expect.”
  - zh: “一家按欧洲买家所期待的方式运作的精密制造服务商。”
  - de/fr/ja/ko/es/it/nl/pt/sv 同步改为「Präzisionsfertigungspartner / partenaire de fabrication de précision / 精密製造パートナー / 정밀 제조 파트너 / socio de fabricación de precisión / partner di produzione di precisione / precisiefabricagepartner / parceiro de fabrico de precisão / precisionspartner」表述。
- `home.advantages.lead`（11 语种）：把 “Chinese toolmaker / 中国模具厂 / 金型メーカー / 금형 제조사 / Werkzeugbauer …” 统一改为 “Chinese precision manufacturing partner / 中国精密制造服务商 / 精密製造パートナー …”。

## 第六轮：三个业务页头图按业主指示替换（3 张）

| 站点文件 | 新图 | 说明 |
| --- | --- | --- |
| `services/cnc-machining-main.webp`（CNC 加工页头图） | `D:\图\image.jpg` | CNC 加工中心主轴＋刀库，替换原来的生产线照片 |
| `services/metal-3d-printing-main.webp`（金属 3D 打印页头图） | `D:\图\metal-3d-printing-home.webp` | LPBF 金属打印点阵件（业主指定的那张图），替换 3D 打印机喷头照 |
| `services/conformal-cooling-main.webp`（随形水路页头图） | `D:\图\conformal-cooling-home-2.webp` | 带蓝色随形水路的模仁图（业主参考的是透明模＋蓝水路＋金属镶件实拍，该实拍带“南俊然3D打印”第三方水印、本机无原始文件；选用本地同主题蓝水路模仁图，无水印问题；若把原图放进 `D:\图` 可再替换并裁掉水印） |

脚本：`scripts/fix-images6.mjs`（降饱和 0.92–0.95、cover 到 1600×1100、放大时按比例锐化——`image.jpg` ×1.40、另外两张 ×1.78）。
缓存版本 `?v=6` → **`?v=7`**（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`）。

## 第七轮：CNC 加工页头图换成业主指定照片

| 站点文件 | 新图 | 说明 |
| --- | --- | --- |
| `services/cnc-machining-main.webp`（CNC 加工页头图） | `D:\图\case-03-home.webp` | 与业主附件同场景的本地原图：深色机床内腔、主轴＋冷却喷嘴正在精铣铝合金型腔块（附件本身未落到本机磁盘，`D:\图` 里有 800×600 的同一张）。按 16:11 cover 到 1600×1100，2.0× Lanczos 放大并锐化（sigma≈1.3），饱和 0.95、webp q80。 |

脚本：`scripts/fix-images7.mjs`。缓存版本 `?v=7` → **`?v=8`**（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`）。

## 第八轮：清除旧案例、上线 5 个新案例（2026-12）

业主指令：清除原有 6 个案例，换成 5 个新案例（素材来自聊天附件，实际存于 `scratch\pasted\`，已归档到 `assets/cases-src/`）。

| 新案例 slug | 封面（1200×750 webp） | 素材来源 | 说明 |
| --- | --- | --- | --- |
| `printed-conformal-cooling-insert` | `public/images/cases/printed-conformal-cooling-insert.webp` | 附件 `pasted-43a59d9c-…jpeg`（640×480，放大 1.88×＋锐化） | 透明示范镶件（红色随形水路）＋金属 3D 打印镶件 |
| `aluminium-3d-printed-bracket` | `…/aluminium-3d-printed-bracket.webp` | 附件 `pasted-f8bac7d1-…jpg`（1200×800） | LPBF 铝合金拓扑优化支架（带点阵支撑） |
| `cnc-machined-aluminium-housing` | `…/cnc-machined-aluminium-housing.webp` | 附件 `pasted-d88020c2-…jpg`（700×700，放大 1.71×＋锐化） | CNC 加工铝合金壳体 |
| `stamping-die-set` | `…/stamping-die-set.webp` | `D:\图\metal-mold-home.webp`（900×700；附件同款但只有 500×500） | 带蓝色弹簧/导柱的冲压模架 |
| `mold-core-cnc-machining` | `…/mold-core-cnc-machining.webp` | 附件 `pasted-5cb24f20-…webp`（1200×1080） | CNC 加工大型模具模仁腔体 |

- 脚本：`scripts/case-images.mjs`（复制 5 张素材到 `assets/cases-src/`，cover 裁切 1200×750、饱和 0.96、放大时锐化）。
- 旧案例图片已移出站点：`public/images/cases/case-01..03-cover.webp`、`public/images/cases/automotive_conformal_cooling_mold_case_study/`、`public/images/ai/` → `_archive/removed-case-images-2026-12/`（保留可回滚）。
- `src/content/cases/registry.ts` 重写为 5 个新 slug（封面地址带 `?v=9`）；`src/content/cases/{11 语种}.json` 全部替换为新 5 个案例（英文为源，其余 10 语种由翻译任务生成并用 `scripts/validate-content.mjs` 校验）。
- 首页「Selected work」展示前 3 个（随形水路镶件、铝合金 3D 打印支架、CNC 铝合金壳体）；业务页关联案例随 `related` 自动更新。

> 同轮补充：随形水路业务页头图 services/conformal-cooling-main.webp 也换成业主那张实拍（透明示范镶件＋金属打印镶件，ssets/cases-src/conformal-cooling-hero-source.jpeg，640×480 → cover 1600×1100，2.5× 放大＋锐化，脚本 scripts/fix-images8.mjs）；全部图片缓存版本升至 ?v=9。

## 第九轮：首页头图更换（2026-12 末）

| 站点文件 | 新图 | 来源与处理 |
| --- | --- | --- |
| `public/images/home/hero-mold.webp`（首页 Hero 右侧主图 + 默认 og:image） | CNC 主轴精铣大型钢制模仁型腔（1200×1080 原图） | `D:\下载图片\c10417417ea70fb286…jpg`（按修改时间排序第 17 张）；cover 到 **1600×1200（4:3）**，饱和 0.95，1.33× 放大＋锐化，webp q80（154 KB）。原图副本存 `assets/home/hero-source.webp`，脚本 `scripts/hero-image.mjs`。 |

缓存版本全部 `?v=9` → **`?v=10`**（`src/config/pages.ts`、`src/content/cases/registry.ts`、`src/app/[locale]/page.tsx`、`contact/page.tsx`）。

同目录其它候选（未采用，可随时替换）：#5 明亮 CNC 车间全景（1080×810）、#18 三坐标测头对模架（1080×610）、#10 两瓣模具实拍（1000×722）、#9 两瓣模具（800×800）。

## 第十轮：首页「精密零件制造」卡片配图更换

| 站点文件 | 新图 | 来源与处理 |
| --- | --- | --- |
| `public/images/home/production-home.webp`（首页第 3 张业务卡：精密零件制造 / CNC + 金属 3D 打印） | 成排精加工金属零件（1073×800） | `D:\下载图片\u=2259690043,3243730659&fm=253…jpg`（按修改时间第 16 张）；替换原来橙色机械臂产线照（D:\图 production-home.webp）；cover 到 1200×750（16:10）、饱和 0.96、1.12× 放大＋锐化、webp q80（107 KB）。原图副本 `assets/home/parts-home-source.jpg`，脚本 `scripts/parts-home-image.mjs`。 |

缓存版本 `?v=10` → **`?v=11`**（同一批 4 个文件）。备选（未采用）：`D:\下载图片` #14 金属打印件阵列（800×1067，竖构图）、#13 模架（868×780，带小水印）。