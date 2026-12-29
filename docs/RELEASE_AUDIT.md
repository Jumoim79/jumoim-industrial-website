# 发布准备与安全审计（GitHub 私有仓库 / Vercel）

日期：2026-12-29　阶段：本地准备，**未执行**任何 `git push`、`vercel deploy`、历史改写。

基线：分支 `master`，HEAD `43424c9`（未变更）；Git 用户 `Jumoim79 <jumoim79@gmail.com>`。

## 1. 备份

| 项目 | 位置 |
| --- | --- |
| 备份目录 | `D:\JUMOIM_SYSTEM\_backups\jumoim-production-20261229-000826\files\`（582 个文件） |
| 备份压缩包 | `D:\JUMOIM_SYSTEM\_backups\jumoim-production-20261229-000826.zip`（62.1 MB） |
| Git 基线记录 | 备份目录内 `GIT_BASELINE.txt`（HEAD、status、diff --stat、全部已跟踪文件清单） |

备份已排除：`.env*`、`node_modules`、`.next`、`.git`、`out`、`deploy\dist`、`*.tsbuildinfo`。未改动 `_archive/legacy-site-2026/`、`_quarantine/`、Git 历史与 HEAD。

## 2. 安全审计结果

| 检查项 | 结果 | 说明 / 建议 |
| --- | --- | --- |
| 环境文件是否被 Git 跟踪 | 通过 | `git ls-files` 中没有任何 `.env*`；`.gitignore` 原本已含 `.env*`，本次补充 `!.env.example` 让示例文件可提交 |
| `.env.local`（磁盘） | 低风险 | 仅含占位值（147 字节），未被跟踪、已被忽略；新站不读取任何 SMTP 变量，可直接删除或留作参考 |
| API Key / Token / 私钥 / Webhook Secret | 未发现 | 对 `src/ scripts/ deploy/ docs/ public/` 及根配置文件做了模式扫描（私钥块、AWS/GitHub/OpenAI/Slack/Google 形态、硬编码 password/secret/token），零命中 |
| `.pem/.key/.p12/.pfx` 等敏感文件 | 未发现 | 仅 `_archive/.../globals.css.bak`（旧 CSS 备份，已被忽略） |
| 日志 / 数据库 / 缓存文件 | 未发现 | 无 `*.log`、`*.sqlite`、`*.db`、`*.sql`；`*.tsbuildinfo` 已在忽略列表 |
| 旧站文件 | 已隔离 | 旧版 `src`、旧 i18n、旧内容管线、未引用图片（59.5 MB）均在 `_archive/`（已忽略，不进入仓库） |
| 未使用的旧配置 | 已隔离 | `components.json`（shadcn 配置）、`tailwind.config.ts`（v3 配置）→ `_quarantine/legacy-config/`（可随时移回） |
| 部署产物 | 已忽略 | `/out/`、`/deploy/dist/`（含 6.4 MB / 19.8 MB 两个 zip 与 67 MB node-build）不进入仓库；`deploy/DEPLOY.md`、`deploy/nginx/*.conf`、`deploy/ecosystem.config.cjs` 保留并会提交 |
| `package.json` ↔ `package-lock.json` | 一致 | lockfileVersion 3；根依赖缺失 0、多余 0、范围不一致 0；已执行 `npm ci` 全量重装验证通过 |
| Node 版本要求 | 已声明 | `engines.node: ">=20.0.0"`（Tailwind v4 要求 Node 20+）；Vercel 默认 Node 22 满足 |

## 3. 本次修改

1. `.gitignore`：保留全部原有规则，追加发布卫生段：`.env` / `.env.*` / `!.env.example`、`/out/`、`/.vercel/`、`/deploy/dist/`、`/_archive/`、`/_quarantine/`、`*.log`、`*.tmp`、`Thumbs.db`。
2. `next.config.js`：改为“默认即 Vercel 原生构建”。
   - `npm run build` → 不设置 `output`（Vercel 需要，`headers()`、图片优化、middleware 均按原生方式工作）
   - `npm run build:node` → `NEXT_OUTPUT=standalone` → `.next/standalone`（自托管 PM2 + Nginx）
   - `npm run build:static` → `NEXT_OUTPUT=static` → `output: "export"` + `trailingSlash` + `unoptimized`（纯静态 Nginx / 对象存储，headers 自动跳过，因为该模式不支持 config headers）
   - `next dev` 流程不变。
3. `package.json`：scripts 增加 `build:node`、保留 `build:static`；新增 `engines.node >=20`。
4. 新增 `scripts/build-standalone.mjs`，并修复 `scripts/build-static.mjs`：通过 `process.execPath` + `next/dist/bin/next` 启动，避免 Windows 下 `npx.cmd` 在无 shell 时静默失败（此前 `npm run build:static` 在无 shell 环境会返回 exit 1）。
5. 新增 `.env.example`（仅注释与占位值，可提交）。生产环境**不需要**任何环境变量即可构建运行。
6. `tsconfig.json`：`exclude` 增加 `_quarantine`、`deploy`（`_archive` 原有），只影响类型检查范围，不影响构建产物。
7. `scripts/make-backup.ps1`、`scripts/make-zips.ps1`：可重复使用的备份/打包脚本；`deploy/dist` 两个包已用新构建重新生成。
8. `README.md` 增加“发布与维护脚本”章节；`deploy/DEPLOY.md` 更新为 `build:node` / Vercel 默认构建说明。

## 4. 验证记录（全部通过）

| 验证 | 结果 |
| --- | --- |
| `npm ci`（Vercel 实际安装路径） | 通过 |
| `npm run build`（默认 / Vercel 目标） | 通过，且 `.next/standalone` 不存在（无 standalone 冲突） |
| `npm run build:node` | 通过，`.next/standalone/server.js` 存在 |
| `npm run build:static` | 通过，`out/en/index.html`、`out/sitemap.xml`、`out/404.html` 存在 |
| `npx eslint src` | 0 问题 |
| 默认构建 `next start` 冒烟 | `/`→308 `/en`；`/en` 200；`/de` 200（德文 h1）；`/en/rfq`→308 `/en/contact`；`/zh/mold`→308 `/zh/plastic-mold`；`/en/nope` 404；`/fr/case-studies` 200；`/ja/plastic-mold` 200 |
| SEO 保留 | `<html lang>`、`title`、canonical、hreflang ×12、Organization（首页）、Organization + BreadcrumbList + Service + FAQPage（业务页）、sitemap 187 条、robots 含 Sitemap 与 Host |
| git 忽略生效 | `_archive`、`_quarantine`、`deploy/dist`、`out`、`.env.local`、`.vercel`、`_quarantine/legacy-config/tailwind.config.ts` 全部 ignored；`.env.example` 未被忽略 |
| 待提交清单 | 76 个新增文件（`src/*`、`deploy/DEPLOY.md`、`deploy/nginx/*.conf`、`deploy/ecosystem.config.cjs`、`docs/*`、`scripts/*`、`public/*`、`.env.example`）+ 63 个已跟踪文件的修改/删除；无任何密钥或环境文件 |

## 5. 下一步（由你执行，我未执行）

1. 在 GitHub 新建**私有**仓库（例如 `jumoim-production`），**不要**勾选 README / .gitignore / License，避免首次推送冲突。
2. 本地提交并推送（建议先看一遍 `git status` 与 `git diff --stat`）：
   ```powershell
   cd D:\JUMOIM_SYSTEM\jumoim-production
   git add -A
   git status            # 确认没有 .env*、_archive、deploy/dist、out
   git commit -m "JUMOIM website v2: 11-language industrial site, RFQ handoff, Vercel-ready build"
   git remote add origin git@github.com:<账号>/jumoim-production.git
   git push -u origin master
   ```
3. Vercel 项目 `jumoin-s-projects/jumoim-production`：
   - Settings → Git → Connect Git Repository → 选择该私有仓库，Production Branch = `master`。
   - Build Command 保持 `npm run build`；Output Directory 留空（Next.js 自动）；Install Command `npm ci`；Node.js Version 选 22.x（或 20.x）。
   - **不要**设置 `NEXT_OUTPUT` 环境变量（本项目不需要任何环境变量）。
   - Domains 确认 `www.jumoim.com` 与 `jumoim.com` 已指向 Vercel。
4. 部署后检查（与本地一致）：`/` 语言跳转、`/en/rfq` → `/en/contact`、`/zh/mold` → `/zh/plastic-mold`、`/sitemap.xml` 187 条、任一语言 `hreflang` 12 条、404 页面。

> 备注：本次未修改 Git 历史。历史中没有 `.env*` 被跟踪；如果以后要把仓库改为公开，仍建议先轮换任何曾写入 `.env.local` 的真实凭据。