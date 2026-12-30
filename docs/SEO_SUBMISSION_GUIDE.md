# 让客人快速找到：SEO 提交与验证指南

站点已经具备的技术 SEO（代码内，已自动化）：

- 每页独立 `title` / `description` / `h1`（11 语种来自 `src/content/site/*.json`）
- canonical + 11 语种 `hreflang` + `x-default`（`src/lib/seo.ts` → `alternatesFor`）
- JSON-LD：Organization（含 `@id`、logo、email、电话、knowsAbout）、WebSite（inLanguage）、BreadcrumbList、Service（5 个业务页）、FAQPage（有 FAQ 的页面）
- `sitemap.xml`：187 条 URL（11 语种 × 17 个路由）并带 `alternates.languages`；`robots.txt` 含 Sitemap/Host 并屏蔽 `/api`、`/admin`
- `app/manifest.ts`（PWA manifest）、`theme-color`、`og:image`（OpenGraph + Twitter Card）
- 性能：全静态预渲染（SSG）、本地 webp 图片、无外部字体/脚本请求
- 旧站路由 308 重定向（避免旧外链丢失权重）

以下 4 步是「让搜索引擎收录并能搜到你」的外部动作，**需要你本人登录各平台操作**（AI 无法代替你的账号）。

## 第 1 步：Google Search Console（最重要）

1. 打开 https://search.google.com/search-console → 「添加资源」→ 选 **网域** 输入 `jumoim.com`（或「网址前缀」`https://www.jumoim.com`）。
2. 验证方式选 **HTML 标记**：复制形如 `<meta name="google-site-verification" content="XXXX">` 里的 `XXXX`。
3. 在 Vercel 项目 → Settings → Environment Variables 添加：
   `GOOGLE_SITE_VERIFICATION = XXXX`（Production / Preview 都勾）→ 重新部署。
4. 回到 GSC 点「验证」。成功后在「站点地图」里提交：`https://www.jumoim.com/sitemap.xml`。
5. 建议对 11 种语言不单独提交（sitemap 已含 `hreflang` 互指）；在「国际定位」里无需额外配置。

## 第 2 步：Bing Webmaster Tools

1. https://www.bing.com/webmasters → 添加站点 `https://www.jumoim.com`；可直接「从 Google Search Console 导入」。
2. 若手动验证：把 `<meta name="msvalidate.01" content="XXXX">` 的 `XXXX` 配到环境变量 `BING_SITE_VERIFICATION` → 重新部署 → 验证。
3. 提交 sitemap：`https://www.jumoim.com/sitemap.xml`。

## 第 3 步：百度搜索资源平台（面向中国客户）

1. https://ziyuan.baidu.com → 用户中心 → 站点管理 → 添加 `https://www.jumoim.com`。
2. 验证方式选 HTML 标签：复制 `content="XXXX"` 配到 `BAIDU_SITE_VERIFICATION` → 重新部署 → 验证。
3. 提交 sitemap（「资源提交 → 站点地图」填 `https://www.jumoim.com/sitemap.xml`）；或使用 API 推送（需要你的 token，按平台提示操作）。

## 第 4 步：IndexNow 主动推送（Bing / Yandex / Seznam / Naver）

仓库里已准备好：
- 验证密钥文件：`public/<32位十六进制>.txt`（内容即密钥，**公开文件**，属于 IndexNow 规范）
- 推送脚本：`npm run seo:indexnow`（`scripts/indexnow-submit.mjs`）

上线或更新内容后执行：

```powershell
cd D:\JUMOIM_SYSTEM\jumoim-production
npm run build:static          # 生成 out/sitemap.xml（也可用 --sitemap=https://www.jumoim.com/sitemap.xml 直接读线上）
npm run seo:indexnow          # 把 187 条 URL 推给 IndexNow
npm run seo:indexnow -- --dry-run   # 只看将发送什么，不发送
```

> Google 不使用 IndexNow，只能走 Search Console；百度的自有推送 API 需要你的 token。

## 第 5 步：可以加速「被搜到」的内容建议（站内，已做一部分）

- 首页 / 业务页标题已包含核心关键词（Precision Plastic Mold、Conformal Cooling Mold、Metal Stamping Die、CNC Machining、Metal 3D Printing）；可在 `/admin` 的 `meta.pages.*` 里按目标市场语言微调 `title` / `description`。
- 每个业务页都有一段 FAQ（已在 JSON-LD FAQPage 里），搜索引擎可展示「常见问答」结果。
- 6 篇案例是独立 URL，可按真实项目补数据（`src/content/cases/*.json`）后提交 IndexNow。
- 如需新增专题落地页（例如「Conformal Cooling Mold Manufacturer」单页），属于代码+内容改动，可另行安排。