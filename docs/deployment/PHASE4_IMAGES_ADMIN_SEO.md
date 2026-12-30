# Phase 4 — 真实图片替换 · 内容后台 + AI 接口 · SEO 强化

日期：2026-12-29　范围：只改本地项目并推送到 `new-site` 分支；**未触碰 `main`、未触发 Production、未改域名 DNS**。

## 1. 图片替换（27/27）

- 全部 27 张在用图片（首页 hero、三大业务卡、5 个业务页主图、工厂、质量、6 个案例封面、案例内 5 图、3 张 `ai/*`）都换成了 **Unsplash 真实工业摄影**，直接覆盖原文件名（`public/images/**` 文件名不变 → 页面代码零改动）。
- 许可：[Unsplash License](https://unsplash.com/license)（可商用、无需署名）。来源与每张图的 photo id 记录在 `docs/IMAGE_SOURCES.md`。
- 第一轮有 9 张命中 Unsplash+ 付费图（CDN 返回 404），已换成免费结果；最终 `failed=0, files=27`。
- 下载与转换：`scripts/fetch-images.mjs`（`curl` 下载 Unsplash 裁剪尺寸 → `sharp` 转 webp q78 写盘；`npm run images:fetch` 可复现，支持 `--only=<路径片段>` 和 `IMAGE_PROXY`）。
- 体积：27 张合计约 2.6 MB（webp），页面仍为本地图片，无外部图床请求、无第三方 Cookie。
- 验证：`/en` 首页 9 张图 `naturalWidth > 0` 且 `broken=0`；截图确认首页、业务卡片（"Precision Parts Manufacturing" 卡已显示真实工厂照片）。

## 2. 内容后台（/admin）与 AI 更新接口

### 2.1 新增文件

| 文件 | 作用 |
| --- | --- |
| `src/lib/admin/auth.ts` | 密码/API Token 校验（常量时间比较）、HMAC 会话 Cookie（HttpOnly、SameSite=Lax、生产加 Secure、12h） |
| `src/lib/admin/store.ts` | 存储适配：本地写 `src/content/**`（fs）；配置 `GITHUB_TOKEN` 后用 GitHub Contents API 提交；`applyPatch` 点路径修改；`changedSections` 差异摘要 |
| `src/app/api/admin/login/route.ts` | `POST` 登录（错误 401 / 未配置 503）、`DELETE` 退出 |
| `src/app/api/admin/files/route.ts` | 文件清单（22 个：`site/*` + `cases/*`）、当前模式、Token 是否配置 |
| `src/app/api/admin/content/route.ts` | `GET ?file=site/en` 读取；`POST` 写入（`content` 整体替换 或 `patch` 点路径）；支持 Cookie 或 `Authorization: Bearer <ADMIN_API_TOKEN>` |
| `src/app/admin/layout.tsx` `page.tsx` `AdminClient.tsx` | 后台界面：登录、左侧 22 个语言文件、JSON 编辑器、校验/格式化/重新加载/保存、提交说明、模式徽标、AI API 提示；`robots noindex` |
| `docs/ADMIN_AND_AI_API.md` | 后台用法、环境变量、API 示例（curl）、内容 JSON 结构速查给 AI、安全说明 |

### 2.2 两种模式

- **本地模式**（无 `GITHUB_TOKEN`）：直接写本机 `src/content/{site,cases}/{locale}.json`，`npm run build` 或重启预览后生效。适合你在本机改。
- **GitHub 模式**（有 `GITHUB_TOKEN`）：通过 GitHub Contents API 提交到 `GITHUB_BRANCH`（默认 `main`，会触发 Vercel 重新部署；只想改预览可设 `new-site`）。Vercel 线上后台必须用这个模式（文件系统只读）。

### 2.3 环境变量（全部可选，写在 `.env.example`）

| 变量 | 用途 |
| --- | --- |
| `ADMIN_PASSWORD` | `/admin` 登录密码（未设置 = 后台锁定） |
| `ADMIN_SESSION_SECRET` | 会话签名密钥（可选） |
| `ADMIN_API_TOKEN` | AI 写入接口 `Authorization: Bearer`（未设置 = 接口 401） |
| `GITHUB_TOKEN` | 线上保存必需；fine-grained PAT，仅需本仓库 Contents: read & write |
| `GITHUB_REPO` / `GITHUB_BRANCH` | 默认 `Jumoim79/jumoim-industrial-website` / `main` |

### 2.4 实测（本地 `next start` + 临时 `ADMIN_PASSWORD` / `ADMIN_API_TOKEN`，26 项全 PASS）

- `/admin` 200 且带 `X-Robots-Tag: noindex, nofollow, noarchive`；`robots.txt` 含 `Disallow: /admin`
- 8 个公开路由正常（`/`→308、`/en`、`/de`、`/zh`、业务页、案例详情、`/zh/contact` 均 200）
- 首页含 `WebSite` JSON-LD（`publisher: /#organization`）与 `Organization` JSON-LD
- `/api/admin/files`、`/api/admin/content` 无凭据 → 401；错误 Bearer → 401；正确 Bearer → 200 (`mode=local`)
- 登录：错误密码 401；正确密码 200 + `jumoim_admin` Cookie；带 Cookie 读取清单 22 个文件、`mode=local`
- AI patch：值相同 → `changed: []` 不提交；改成 `Learn more >>` → `changed: ["common"]` 并写入磁盘；再改回 → 恢复原值（随后用 `git cat-file` 恢复了 en.json 原始字节，`src/content` 无 diff）
- 错误请求：未知文件 400、同时给 content+patch 400、不存在的点路径 500 带错误信息

## 3. SEO 强化与「被快速找到」工具

已落地（代码）：

- `WebSite` JSON-LD（`inLanguage`、`publisher → #organization`）+ `Organization` 增加 `@id`；`ImageObject` 辅助函数
- 搜索引擎验证 meta 改为**环境变量注入**：`GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`、`BAIDU_SITE_VERIFICATION`、`YANDEX_SITE_VERIFICATION`、`SOGOU_SITE_VERIFICATION`（不设置则不输出）
- `app/manifest.ts`（PWA manifest：名称、theme、icons）
- `robots.txt` 增加 `Disallow: /admin`；`next.config.js` 给 `/admin/*`、`/api/*` 加 `X-Robots-Tag: noindex, nofollow, noarchive`
- IndexNow：公开密钥文件 `public/e4cbec7ef49085cbcd98c625236375d4.txt`；脚本 `scripts/indexnow-submit.mjs`（`npm run seo:indexnow`，支持 `--dry-run`、`--sitemap=<url|path>`，默认读 `out/sitemap.xml`）——已用测试 sitemap 验证 dry-run 输出（2 条 URL + keyLocation）
- `docs/SEO_SUBMISSION_GUIDE.md`：Google Search Console / Bing Webmaster / 百度资源平台 的逐步操作（含把验证码填到哪个环境变量）、sitemap 提交 URL、IndexNow 用法、可继续强化的内容建议

仍需业主本人操作（AI 无你的平台账号）：

1. GSC / Bing / 百度 添加站点 → 复制验证码 → 填对应环境变量 → 重新部署 → 点验证 → 提交 `https://www.jumoim.com/sitemap.xml`
2. 上线后执行 `npm run build:static` + `npm run seo:indexnow`（或在 Vercel 部署后跑一次 `npm run seo:indexnow -- --sitemap=https://www.jumoim.com/sitemap.xml`）

## 4. 构建验证

| 检查 | 结果 |
| --- | --- |
| `npx eslint src` | exit 0，0 问题 |
| `npm run build` | exit 0（SSG 11 语种 + 6 案例；`/admin`、`/api/admin/*`、`/manifest.webmanifest` 均为动态路由） |
| `node scripts/validate-content.mjs` | exit 0，22 个内容文件全部 ✓ |
| 后台/API 冒烟 | 26/26 PASS（见 2.4） |
| `src/content` | 冒烟后已还原，无 diff |

## 5. 之前阶段遗留、仍需业主在浏览器完成的事项（本次未改变其状态）

1. GitHub 仓库 `Jumoim79/jumoim-industrial-website` 仍为 **Public**（Phase 2/3 的报告已说明）。
2. Vercel 项目 `jumoin-s-projects/jumoim-production` 尚未连接该仓库，因此**仍无 Preview URL**；`new-site` 分支最新提交已推送（本次又追加一个提交）。
3. Vercel **Deployment Protection** 开启（默认别名 302 到 `vercel.com/sso-api`），Preview 需要关闭保护或配置自动化绕过。
4. 开启线上后台时请在 Vercel 配置 `ADMIN_PASSWORD`、`ADMIN_API_TOKEN`、`ADMIN_SESSION_SECRET`、`GITHUB_TOKEN`（及可选 `GITHUB_BRANCH=new-site` 先验证、再改 `main`）。