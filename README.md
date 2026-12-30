# JUMOIM — 工业官网（11 种语言）

面向欧美工业采购客户的精密模具与零部件制造商官网：精密塑胶模具（核心：随形水路 / conformal cooling）、精密五金模具（冲压）、精密零件加工（CNC + 金属 3D 打印），唯一转化入口是 RFQ（工程询价）→ 直接转邮箱 / WhatsApp 人工对接。

技术栈：Next.js 14 App Router + TypeScript + Tailwind CSS v4，全站静态生成（SSG），11 种语言独立 URL + hreflang。

## 1. 运行

```powershell
npm install
npm run dev          # http://localhost:3000 -> 自动跳转 /en

npm run build        # 默认构建：标准 Next.js 输出，Vercel 直接可用（不要手动加 output: standalone）
npm run start        # 本地预览生产构建

npm run build:node   # 自托管 Node 包：.next/standalone（PM2 + Nginx 反代，见 deploy/DEPLOY.md 方案 B）
npm run build:static # 纯静态导出：out/（Nginx 静态 / 对象存储，见 deploy/DEPLOY.md 方案 A）
```

## 2. 站点结构（每页 11 种语言）

| URL（跟随 locale） | 内容 |
| --- | --- |
| `/` | 首页：定位、三大业务、随形冷却技术带、6 步流程、优势、行业、案例、质量、RFQ |
| `/plastic-mold` | 精密塑胶模具（注塑模具） |
| `/conformal-cooling-mold` | 随形冷却模具（核心技术页） |
| `/metal-mold` | 精密五金模具（冲压模具） |
| `/cnc-machining` | CNC 加工 |
| `/metal-3d-printing` | 金属 3D 打印（LPBF） |
| `/capabilities` | 制造能力（工艺、文件格式、交付文档） |
| `/quality` | 质量控制与检测 |
| `/case-studies` + `/case-studies/[slug]` | 6 篇工程应用案例 |
| `/about` | 关于 JUMOIM |
| `/contact` | RFQ 询价 + 邮箱 / WhatsApp 直达 |

旧路由（`/mold`、`/metal-tooling`、`/cnc`、`/quality-control`、`/rfq`、`/services`、`/production`、`/ai-case`、`/blog`）在 `src/middleware.ts` 里做 308 重定向到新地址，保留原有外链与 SEO 权重。

## 3. 内容与多语言

- 英文为唯一内容源：`src/content/site/en.json`、`src/content/cases/en.json`。
- 其他 10 种语言：`src/content/site/{zh,de,fr,ja,ko,es,it,nl,pt,sv}.json`、`src/content/cases/…`，结构与英文完全一致。
- 读取方式：`src/lib/i18n.ts` 的 `getSite(locale)` / `getCases(locale)`，**以英文为兜底深合并**（某语言缺键时显示英文，不会出现空白页）。
- 页面正文是 `blocks` 数组（prose / cards / table / steps / groups / checklist / list / faq），由 `src/components/site/Blocks.tsx` 统一渲染；新增段落只需改 JSON，不改代码。
- 校验脚本：`node scripts/validate-content.mjs [locale…]` 检查 JSON 合法性、键结构、数组长度、空字符串。

翻译其他语言时**不要改动**：品牌名、材料牌号（P20/S136/H13/1.2709/6061-T6…）、工艺缩写（CNC/EDM/LPBF/CMM/DFM）、标准号（ISO 9001/SPI/VDI）、数字与单位。

## 4. 新增 / 修改案例

1. 在 `src/content/cases/registry.ts` 增加一项（slug、division、cover、gallery、related、featured、order）。
2. 在 11 个 `src/content/cases/*.json` 的 `items` 下增加同名 slug 的内容。
3. `sitemap.ts` 与 `generateStaticParams` 自动包含新案例。

## 5. RFQ 询价流程（无后端、无虚假成功提示）

- 表单在 `src/components/site/RfqForm.tsx`：姓名、公司、国家、企业邮箱、项目类型、材料、数量、公差、表面处理、期望交期、技术说明。
- 前端校验后生成询价编号（`JUMOIM-RFQ-YYYYMMDD-XXXX`）并生成**英文**询价正文（工程师可直接处理）。
- 客户自行选择 **邮件**（`mailto:` 带主题与正文）或 **WhatsApp**（`wa.me` 预填文本）发送；界面明确提示“尚未发送任何内容”，不伪造“提交成功”。
- 图纸文件不上传到网站（没有公开存储风险），提示客户在邮件中附 STEP/IGES/STL/DWG/DXF/PDF。
- 联系方式集中在 `src/config/company.ts`，改一处全站生效（页头、页脚、CTA、mailto、wa.me、结构化数据）。

## 6. SEO

- 每页独立 `title` / `description` / `h1`（来自 `meta.pages.*` 与各页 hero）。
- `generateMetadata` 统一输出 canonical + 11 种语言 hreflang + x-default + OpenGraph + Twitter Card（`src/lib/seo.ts`）。
- 结构化数据：Organization（布局）、BreadcrumbList（各页）、Service（5 个业务页）、FAQPage（含 FAQ 区块的页面）。
- `app/sitemap.ts` 输出全部语言 × 全部页面 × 6 篇案例并带 `alternates.languages`；`app/robots.ts` 指向 sitemap。
- `html lang` 按语言设置（zh → zh-CN）；`dynamicParams = false`，未知语言/未知路径返回真实 404。

## 7. 设计与可访问性

- 设计语言：深墨绿黑 + 纸白 + 信号橙（#e85c1a）+ 技术青（#1c8f8a），1px 网格线、等宽小标签、表格化参数区，符合欧美工业买家对“精密、克制、可审计”的预期。
- 无外部字体请求（系统字体栈，避免构建期网络依赖与 GDPR 风险）；图片全部为本地资源，Next/Image 自动优化。
- 语义化地标、跳转到主内容链接、键盘可达下拉菜单（focus-within）、`prefers-reduced-motion` 降级、表单 label 与错误提示关联。

## 8. 目录速览

```
src/
  app/[locale]/…            页面与布局（11 语言 SSG）
  app/sitemap.ts, robots.ts  SEO 路由
  components/site/          页头、页脚、语言切换、区块渲染、案例卡、RFQ 表单、图标
  config/company.ts         公司事实（邮箱 / WhatsApp / 域名）
  config/pages.ts           页面 → 路径 / 图片 / 关联页面
  content/site/*.json       全站文案（11 种语言）
  content/cases/*.json      案例文案（11 种语言）
  content/cases/registry.ts 案例结构（与语言无关的图片、分类、关联）
  i18n/config.ts            11 种语言与 hreflang / og 映射
  lib/i18n.ts               字典读取与深合并兜底
  lib/seo.ts                metadata、hreflang、JSON-LD 生成器
  middleware.ts             语言检测 + 旧链接 308 重定向
_archive/legacy-site-2026/  旧版 src、旧 i18n 系统、旧内容管线与备份（不参与构建，可随时查阅或彻底删除）
docs/CONTENT_CONFIRMATION.md 上线前需业务方确认的事实清单
scripts/validate-content.mjs 多语言内容校验
```
## 9. 发布与维护脚本（release scripts）

| 脚本 | 用途 |
| --- | --- |
| `npm run build` | 标准构建（Vercel 直接可用；不会生成 standalone / export） |
| `npm run build:node` | 自托管 Node 包 `.next/standalone`（`scripts/build-standalone.mjs`） |
| `npm run build:static` | 静态导出 `out/`（`scripts/build-static.mjs`） |
| `node scripts/validate-content.mjs [locale…]` | 校验 11 语种内容 JSON：键结构、数组长度、空串、JSON 合法性 |
| `scripts/make-zips.ps1` | 把 `out/` 与 `deploy/dist/node-build/` 打成 `deploy/dist/jumoim-static.zip` / `jumoim-node.zip` |
| `scripts/make-backup.ps1` | 变更前备份到项目外 `D:\JUMOIM_SYSTEM\_backups\`（排除 `.env*`、`.git`、`node_modules`、`.next`、`out`、`deploy\dist`） |
| `scripts/prune-public.mjs [--apply]` | 找出/移走 `public/` 里未被引用的资源（移到 `_archive`，不删除） |
| `npm run images:fetch` | 从 Unsplash 重新下载 27 张工业摄影图并转 webp 写入 `public/images`（来源见 `docs/IMAGE_SOURCES.md`） |
| `node scripts/fix-images2.mjs` | 第二轮图片修正：取 `D:\图` 原始素材（降饱和/锐化/裁切）替换 11 张 + 1 张 Unsplash 实拍 |
| `node scripts/build-logo.mjs [--source=<png>]` | 由提供的 Logo 位图生成清洁品牌资产（#c71516 归一、透明底、favicon.ico / apple-touch-icon / PWA 图标） |
| `npm run seo:indexnow [-- --dry-run]` | 把 `out/sitemap.xml`（或 `--sitemap=<url>`）里的 URL 推送给 IndexNow（Bing/Yandex/Naver/Seznam） |
| `/admin` 后台 + `/api/admin/content` | 内容后台（`ADMIN_PASSWORD`）与 AI 更新 API（`ADMIN_API_TOKEN`），详见 `docs/ADMIN_AND_AI_API.md` |

发布审计与 GitHub / Vercel 对接步骤见 `docs/RELEASE_AUDIT.md`。

## 10. 后台、AI 接口与 SEO 提交

- **内容后台 `/admin`**：登录密码来自 `ADMIN_PASSWORD`；本地模式直接写 `src/content/*.json`，线上配置 `GITHUB_TOKEN` 后通过 GitHub API 提交并触发 Vercel 重新部署。详见 `docs/ADMIN_AND_AI_API.md`。
- **AI 更新接口**：`GET/POST /api/admin/content`（`Authorization: Bearer $ADMIN_API_TOKEN`，支持 `content` 整体替换或 `patch` 点路径修改）。详见 `docs/ADMIN_AND_AI_API.md`。
- **搜索引擎验证**：`GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` / `BAIDU_SITE_VERIFICATION` / `YANDEX_SITE_VERIFICATION` / `SOGOU_SITE_VERIFICATION` 环境变量注入验证 meta；提交步骤见 `docs/SEO_SUBMISSION_GUIDE.md`。
- **IndexNow 推送**：`npm run seo:indexnow`（可加 `-- --dry-run`、`--sitemap=<url>`）。
- **图片来源与许可**：`docs/IMAGE_SOURCES.md`（Unsplash License，可商用、无需署名）；重新下载用 `npm run images:fetch`。