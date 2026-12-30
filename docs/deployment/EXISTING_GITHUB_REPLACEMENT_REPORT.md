# 旧 GitHub 仓库替换报告（Jumoim79/jumoim-industrial-website）

生成时间：2026-12-29　执行者：AI 代理（Codex/Claude 自动化）
项目目录：`D:\JUMOIM_SYSTEM\jumoim-production`

## 0. 当前状态一览

| 阶段 | 状态 | 说明 |
| --- | --- | --- |
| 一、检查旧仓库 | ✅ 完成 | 存在、**Public**、默认分支 `main`、唯一分支 `main`、最新提交 `aa0ad53`、6 个提交 |
| 二、备份（旧仓库 + 本地新版） | ✅ 完成 | 旧仓库完整镜像 + main 文件归档 + 本地两次快照 + 清单与 SHA-256 |
| 三、仓库私有化 | ⏸ **待业主操作** | 业主已同意改 Private；`gh` 未登录，需业主网页改或先 `gh auth login` |
| 四、新版替换准备 | ✅ 完成 | 暂存审计通过；`LICENSE` 按业主决定保留并提交 |
| 五、提交与推送 | ✅ 完成（可回滚） | 本地 commit `3d545cf` → 非强制 ours 合并 `202d588` → 推送**新分支 `new-site`**；`main` 未动、未 force |
| 六、Vercel | ⏸ 待业主确认 | 需在现有项目 `jumoin-s-projects/jumoim-production` 查看 Git 连接与 Preview 部署 |
| 七、Preview 验证 | ⏸ 待 Preview URL | 拿到真实 Preview URL 后执行（脚本化 curl 验证 + 人工核对） |
| 九、Production | ⛔ 未执行 | 业主未批准前不发布 Production、不改域名、不删旧部署 |

## 1. 旧仓库检查（匿名 GitHub API + git ls-remote）

| 项目 | 结果 |
| --- | --- |
| 仓库 | `Jumoim79/jumoim-industrial-website`，存在，`fork=false`，`has_pages=false` |
| 可见性 | **public**（`pushed_at=2026-12-29T03:27:48Z` 为本次 push 新分支） |
| 默认分支 | **main** |
| 分支 | `main`（`aa0ad53`）、`new-site`（`202d588`，本次新增） |
| 旧 main 最新提交 | `aa0ad53` “resolve merge conflict - keep local version” 2026-06-29 |
| 旧 main 历史（6 个提交） | `aa0ad53`（合并）→ `d0e1633`、`d3fb448` → `54070f3` → `69fb521` → `888a93c`（create-next-app） |
| 协作者 | 匿名 API 401「Requires authentication」无法确认；需业主在 Settings → Collaborators 查看（见风险 5） |
| 是否连接 Vercel | 本机无法确认（Vercel API 不可达、无 token）；需业主在 Vercel 项目 Settings → Git 查看（见风险 1） |
| 旧站技术特征 | `src/app/[locale]`、`src/app/api/render/*`、`api/generate-case`、`api/cases/*`、`data/`、`messages/`、`next.config.js` + `next.config.ts` 并存、`generate-images.js`、`LICENSE`（MIT, Jumoim79）、`CLAUDE.md`、`body.json` |
| 敏感文件扫描（旧 main 155 个受跟踪文件） | 无 `.env*`、`.pem/.key/.p12/.pfx`、`.log`、`.sqlite/.db`、`secret/credential` 命名文件 |

## 2. 备份（全部位于 `D:\JUMOIM_SYSTEM\_backups\`）

清单文件：`D:\JUMOIM_SYSTEM\_backups\BACKUP_MANIFEST-20261229-112837.txt`

| SHA-256 | 大小 | 文件 |
| --- | --- | --- |
| `2FB687C9E4FD17C9439C337BD7A17FE409C40FD7D2C884A52C3D336C22DF692A` | 62.1 MB | `jumoim-production-20261229-000826.zip`（Phase 1 变更前快照，582 文件） |
| `EE5D13DEAC3BC4812F6BEFF8F019A9A4D400AF56B06FEDB9593385F793A1D9E4` | 62.11 MB | `jumoim-production-20261229-112826.zip`（本次提交后快照，589 文件，含 `LICENSE` 与 `docs/deployment/`） |
| `88A6BB02053BAFA7E2A1B069C2929E052B32D84D0C9BB10D5A6BAE6ACD2E629A` | 11.61 MB | `old-github-repo\full-mirror-20261229-005522\jumoim-industrial-website-mirror.zip`（旧仓库完整 Git 镜像压缩） |
| `F7BBBB08BE13E48ADA79E9A04F50F18C8EEE644628F4EFE3D7C06BB73C74F2BB` | 11.6 MB | `old-github-repo\full-mirror-20261229-005522\jumoim-industrial-website-main-aa0ad53.zip`（旧 main 文件归档） |

- 旧仓库 Git 镜像目录：`D:\JUMOIM_SYSTEM\_backups\old-github-repo\full-mirror-20261229-005522\jumoim-industrial-website.git`（`git fsck` 通过，`refs/heads/main = aa0ad53`，恢复命令：`git clone <该目录>` 或 `git --git-dir=<该目录> log`）
- 本地项目快照排除：`.env*`、`node_modules`、`.next`、`.git`、`out`、`deploy\dist`、`*.tsbuildinfo`；因此**不含任何环境变量、密钥或凭据**
- 第一次克隆（HTTPS）因本机到 GitHub 带宽仅约 40 KB/s 超时，只留下不完整目录 `old-github-repo\20261229-004618\`（9.1 MB 残缺），已弃用，可删除，不影响上面两个完整备份

## 3. 新旧差异（替换后仓库文件树 vs 旧 main）

| 指标 | 数值 |
| --- | --- |
| 旧 main 受跟踪文件 | 155 |
| 替换后受跟踪文件 | 114（会话中的 `git add -A` 后 143 个变更条目：A 79 / M 19 / D 44 相对本地旧 HEAD） |
| 相对旧 main：删除 | 141 |
| 相对旧 main：新增 | 100 |
| 相对旧 main：路径相同但内容不同 | 12（`.gitignore`、`README.md`、`next.config.js`、`package-lock.json`、`package.json`、`postcss.config.mjs`、`public/favicon.ico`、`src/app/[locale]/layout.tsx`、`src/app/[locale]/page.tsx`、`src/app/globals.css`、`src/app/layout.tsx`、`tsconfig.json`） |

### 将删除的旧站文件（141，按目录）
`src` 102、`public` 29、`data` 2、`messages` 2、根目录 6：`CLAUDE.md`、`body.json`、`generate-images.js`、`next.config.ts`、`tailwind.config.js`、以及（原定删除的）`LICENSE`

> 业主决定**保留 LICENSE**：已将旧仓库根目录的 MIT `LICENSE`（Copyright (c) 2026 Jumoim79）复制进新版项目并随本次提交保存，因此实际删除数为 140，`LICENSE` 仅内容不变地保留。

### 将新增的新站文件（100，按目录）
`src/app` 14、`src/components` 13、`src/content` 23、`src/config` 2、`src/lib` 2、`src/i18n` 1、`src/middleware.ts` 1、`public/images` 27、`public` 2（`favicon.svg`、`logo-jumoim.svg`）、`scripts` 6、`deploy` 4、`docs` 5、`.env.example` 1、以及本地旧 HEAD 就已存在但旧仓库没有的 `public/favicon.ico` 等

## 4. 敏感文件审计（提交前 / 推送前）

- 已跟踪环境文件：`git ls-files "*.env" "*.env.*" ".env*"` → 0
- 已跟踪私钥：`git ls-files "*.pem" "*.key" "*.p12" "*.pfx"` → 0
- 暂存区敏感命名扫描：仅 `.env.example`（纯注释占位，业主允许提交）
- 忽略规则命中（`git check-ignore -v`）：`.env.local`、`deploy/dist`、`_archive`、`_quarantine`、`.vercel`、`node_modules`、`.next`、`out` 全部 ignored
- 备份包内不含 `.env*` / 密钥 / 凭据

## 5. Git 操作记录（全部可回滚、无强制操作）

```
本地 HEAD 变更：
  43424c9 (旧本地 HEAD，历史保留)
    └─ 3d545cf  Release JUMOIM multilingual production website      （143 个文件变更；+LICENSE）
         └─ 202d588  Merge legacy repository history (old website) - keep new JUMOIM website content
                     parents: 3d545cf（新版） + aa0ad53（旧仓库 main 顶端）
                     树与 3d545cf 完全一致（git diff HEAD~1 HEAD 为空）

远程（origin = git@github.com:Jumoim79/jumoim-industrial-website.git）：
  main      = aa0ad53   （未改动、仍为默认分支）
  new-site  = 202d588   （本次推送，快进新建；git push -u origin master:new-site，耗时 7 秒）
```

- 未使用 `--force` / `--force-with-lease`；未改写任何历史；旧 main 的 6 个提交仍完整保留在 `new-site` 的血缘中（合并的第二父）
- 未新建 GitHub 仓库；未删除旧仓库；未改动 Vercel 项目；未改 DNS
- 本地分支名为 `master`，远程推送目标为 `new-site`（本地 `master` 现在跟踪 `origin/new-site`）

## 6. 待业主完成的两件事

### A. 仓库私有化（已获业主同意，但改可见性需要登录态）

任选其一：
1. 浏览器：https://github.com/Jumoim79/jumoim-industrial-website/settings → 页面底部 **Danger Zone** → **Change visibility** → 选 **Private** → 按提示输入仓库名确认。
2. 或先在本机终端完成 `gh auth login --hostname github.com --git-protocol ssh --web`，然后由我执行：
   `gh repo edit Jumoim79/jumoim-industrial-website --visibility private --accept-visibility-change-consequences`

> 提醒：仓库目前仍是 Public，且 `new-site` 分支已公开可见（含新版源码）。如不希望新版源码公开，请尽快改 Private。

### B. 确认 Vercel 连接并给出 Preview URL

1. 打开 https://vercel.com/jumoin-s-projects/jumoim-production/settings → **Git**：
   - 若已连接 `Jumoim79/jumoim-industrial-website`：本仓库新增的 `new-site` 分支应已触发一次 **Preview Deployment**（Production Branch 仍为 `main`，不受影响）。
   - 若未连接该仓库或连接的是别的仓库：**不要**新建 Vercel 项目；在此处 Connect Git Repository 选择 `Jumoim79/jumoim-industrial-website`（Production Branch 设为 `main`）。
2. 打开 https://vercel.com/jumoin-s-projects/jumoim-production/deployments ，找到 `new-site` 分支的 Preview 部署，把 **Preview URL** 发给我（例如 `jumoim-production-xxxx-jumoin-s-projects.vercel.app`）。
3. 若 Vercel 项目开了 **Deployment Protection**（Vercel Authentication），Preview URL 会返回 401；届时需要在 Deployments → 该部署 → Protection 里关闭或提供可访问方式，否则我只能在管理员浏览器里人工核对。

## 7. 拿到 Preview URL 后我会做的验证（对应任务书第七步）

用真实 Preview URL（不是本地构建）逐项 `curl` 校验并记录结果：
11 种语言首页（en/zh/de/fr/ja/ko/es/it/nl/pt/sv）、`/en` 首页 `<title>`/`<h1>`、六个业务方向页面（`plastic-mold`、`conformal-cooling-mold`、`metal-mold`、`cnc-machining`、`metal-3d-printing`、`capabilities`）、`/quality`、`/about`、`/case-studies` + 6 个案例详情、`/contact`（RFQ）、`/sitemap.xml`（应为 187 条）、`/robots.txt`、canonical、`hreflang`（12 条）、JSON-LD（Organization / Service / BreadcrumbList / FAQPage）、旧路由 308（`/en/rfq`→`/en/contact`、`/zh/mold`→`/zh/plastic-mold` 等）、未知路径 404、图片资源 HTTP 200、响应头安全项，以及 Vercel 构建日志是否有警告/错误。

## 8. 剩余风险与待确认

1. **Vercel 连接状态未知**（本机无法访问 Vercel API）：若 Vercel 项目实际并未连接该 GitHub 仓库（例如之前是 CLI 手动部署），则本次 push 不会自动产生 Preview，需要业主在 Settings → Git 连接（或明确授权我用 CLI 部署，需要 Vercel 登录）。
2. **仓库仍为 Public**（见 §6A）：新版源码目前公开可见，直到改为 Private。
3. **Production 尚未切换**：`main` 仍是旧站，域名 `jumoim.com` / `www.jumoim.com` 仍指向旧站的生产部署。切到新版需要：Preview 验证通过 → 业主批准 → 将 `new-site` 合并/快进到 `main`（本报告中的 `202d588` 已把 `main` 旧顶端作为父节点，因此 `git push origin new-site:main` 是**快进推送**，不需要 force）→ Vercel 自动生产部署 → 观察后确认。
4. **协作者未知**：匿名 API 无法列协作者，若仓库有其他人协作者，需要业主自行确认其权限。
5. **LICENSE**：保留的是旧仓库的 MIT 许可（Copyright (c) 2026 Jumoim79），与新版站点并存；若新版希望采用其他许可，请告知后再调整。
6. **旧仓库里被删除的旧站文件**（`src/app/api/render/*` 等）在 `new-site` 分支中不再存在，但仍完整保留在 `main` 分支与备份镜像中，随时可取回。
7. **部署模式**：新版默认 `npm run build` 不带 `output: standalone`（Vercel 原生）；自托管才用 `npm run build:node` / `build:static`。Vercel 不要设置 `NEXT_OUTPUT`。
8. **一次超时残留**：`D:\JUMOIM_SYSTEM\_backups\old-github-repo\20261229-004618\` 是不完整的克隆残留（非备份），可安全删除。

## 9. 常用命令（供业主或后续执行者）

```powershell
cd D:\JUMOIM_SYSTEM\jumoim-production

# 查看状态
git status --short
git log --oneline --graph -8 --all
git remote -v
git ls-remote origin

# 回滚本地提交（保留文件）
git reset --soft 43424c9

# 业主授权后，将新版快进到 main（不需要 force；先确认没有 force 需求）
git push origin new-site:main

# 校验旧仓库镜像备份
git --git-dir="D:\JUMOIM_SYSTEM\_backups\old-github-repo\full-mirror-20261229-005522\jumoim-industrial-website.git" log --all --oneline
```

## 10. 业主询问检查结果（2026-12-29 追加，均为只读探测）

### 10.1 GitHub：仍未私有化

- 匿名 GitHub API：`GET /repos/Jumoim79/jumoim-industrial-website` → HTTP 200，`visibility=public`、`private=false`、`default_branch=main`、`pushed_at=2026-12-29T03:28:48Z`（本次 push 时间）。
- `gh auth status`：仍未登录（`You are not logged into any GitHub hosts`）。
- 结论：**仓库仍是 Public**；`new-site` 分支（`b5d18b0`）目前公开可见。

### 10.2 Vercel：未发现 any Preview（判断为未连接本仓库）

| 证据 | 结果 |
| --- | --- |
| GitHub commit statuses（b5d18b0 / 202d588 / aa0ad53） | `total_count=0`，无 Vercel 状态 |
| GitHub check-runs（b5d18b0） | `total_count=0` |
| GitHub deployments | `[]`（空） |
| `https://jumoim-production-git-new-site-jumoin-s-projects.vercel.app`（经代理） | **404 `DEPLOYMENT_NOT_FOUND`** |
| `https://jumoim-production-b5d18b0-jumoin-s-projects.vercel.app`（经代理） | **404 `DEPLOYMENT_NOT_FOUND`** |
| `https://api.vercel.com/v6/deployments?...`（经代理，无 token） | 403 `The request is missing an authentication token` |

- 连旧 `main` 的顶端提交 `aa0ad53` 也没有任何 Vercel status/deployment，因此判断：现有 Vercel 项目 `jumoin-s-projects/jumoim-production`（`.vercel/project.json` 中 projectId `prj_2CtzNL0e1vxSwmD2E1KrpIJmcHNc`）**没有连接 `Jumoim79/jumoim-industrial-website` 仓库**（历史上应为 CLI 或无 Git 集成部署），所以本次 `new-site` 推送没有产生任何 Preview。
- 网络限制：本机直连 `*.vercel.app` 被 DNS 污染（解析为 211.104.160.39 / 199.96.63.53 等非 Vercel 地址），但本机系统代理 `http://127.0.0.1:7899` 可用（`curl -x` 成功访问 api.vercel.com 与 www.jumoim.com）→ 一旦真的有 Preview，可用 `curl -x http://127.0.0.1:7899` 验证分支别名 `https://jumoim-production-git-new-site-jumoin-s-projects.vercel.app`。

### 10.3 生产站点现状（未做任何改动）

| 检查 | 结果 |
| --- | --- |
| `www.jumoim.com` DNS | `76.76.21.164`（Vercel） |
| `https://www.jumoim.com/en` | 200，仍是**旧站**：`<title>JUMOIM | Precision Mold & Advanced Manufacturing Solutions | JUMOIM</title>`，`<h1>Precision ManufacturingSolutions for Global Industry</h1>`，hreflang 0 条 |
| `https://www.jumoim.com/` | 307 → `https://www.jumoim.com/en`（旧站行为） |
| `https://jumoim.com/` | 308 → `https://www.jumoim.com/` |
| 是否已发布 Production | **否**（本代理未推送 `main`、未执行 `vercel --prod`、未改域名） |

### 10.4 要拿到 Preview 需业主操作（不改 main、不触发 Production）

1. 先把仓库改为 Private（Settings → Danger Zone → Change visibility；或 `gh auth login` 后由代理执行 `gh repo edit --visibility private`）。
2. Vercel 项目 `jumoin-s-projects/jumoim-production` → Settings → Git → **Connect Git Repository** → 选择 `Jumoim79/jumoim-industrial-website`；Production Branch 保持 `main`；Install Command `npm ci`、Build Command `npm run build`、Output Directory 留空、Node.js 22.x、**不设置任何环境变量**。
   - 连接时若 GitHub 授权页要求授予该私有仓库访问权限，请业主在浏览器确认。
3. 连接完成后，`new-site` 分支推送会自动生成 Preview（若未自动触发，在 Deployments 里对 `new-site` 点 Redeploy）。届时无需业主粘贴 URL：代理可用
   `curl -x http://127.0.0.1:7899 https://jumoim-production-git-new-site-jumoin-s-projects.vercel.app/` 探测并完成第七阶段验证。

## 11. Phase 3 — new-site 分支与 Vercel Preview 状态（2026-12-29 追加）

目标：建立独立 `new-site` 分支并部署 Vercel Preview（只允许 Preview，不允许 Production）。

### 11.1 检查结果

| 项目 | 结果 |
| --- | --- |
| 本地分支 / HEAD | `master` = `f1d31d6`，工作区干净；跟踪 `origin/new-site` |
| 远程分支 | `main` = `aa0ad53`（**未改动**）、`new-site` = `f1d31d6`（已推送） |
| GitHub 私有化 | ❌ 仍为 **Public**（匿名 API：HTTP 200 / `visibility=public` / `pushed_at=2026-12-29T11:23:34Z`） |
| `gh` 登录态 | ❌ 未登录 |
| Vercel Git 集成 | ❌ **未连接**：GitHub `deployments=[]`、`commits/f1d31d6/status total=0`、`check-runs total=0`；经代理访问分支别名 `jumoim-production-git-new-site-jumoin-s-projects.vercel.app` → **404 DEPLOYMENT_NOT_FOUND** |
| Vercel CLI 凭据 | ❌ `VERCEL_TOKEN` 未设置；`%APPDATA%\com.vercel.cli\auth.json` 不存在（无登录态，不能用 CLI 触发 Preview；也禁止向聊天索要 token） |
| Vercel 部署保护 | ⚠️ 开启：项目默认别名 `jumoim-production-jumoin-s-projects.vercel.app` 经代理访问返回 **302 → vercel.com/sso-api**（Vercel Authentication） |
| 生产站点 | 未改动：`www.jumoim.com/en` 200（旧站，`X-Matched-Path: /[locale]`）；`jumoim.com` → 308 → `www.jumoim.com` |

### 11.2 本地发布审计（Phase 3 第 5 项，全部通过）

| 检查 | 结果 |
| --- | --- |
| `node scripts/validate-content.mjs` | exit 0，22 个内容文件（11 语种 × site/cases）全部 ✓ |
| `npx eslint src` | exit 0，0 问题 |
| `npm run build`（默认 / Vercel 目标） | exit 0，SSG 生成 11 语种 11 页面 + 6 案例；`.next/standalone` 不存在（Vercel 兼容） |
| `git status --short` | 空（干净） |

### 11.3 结论：Preview 被 Vercel Git 集成阻塞（未产生任何 Vercel 构建）

- 本阶段**无法**生成真实 Preview URL：现有 Vercel 项目 `jumoin-s-projects/jumoim-production` 没有连接 `Jumoim79/jumoim-industrial-website`，因此推送 `new-site` 不会触发构建；本机也没有 Vercel 登录态/token，不能用 CLI 部署。
- 未解决/待业主操作（按顺序）：
  1. GitHub 仓库改为 **Private**（Settings → Danger Zone → Change visibility；或 `gh auth login` 后由代理执行 `gh repo edit --visibility private`）。
  2. Vercel 项目 → Settings → Git → **Connect Git Repository** → 选择 `Jumoim79/jumoim-industrial-website`（私有仓库需在 GitHub 授权页允许 Vercel App 访问）。Production Branch 保持 `main`；Install `npm ci`、Build `npm run build`、Output Directory 留空、Node.js 22.x、**不设置任何环境变量**（尤其不要设 `NEXT_OUTPUT`）。
  3. 连接后，Vercel 会先对 `main` 做一次 Production 构建（`main` = 旧站源码：Next 16.2.9 / React 19，https://github.com/Jumoim79/jumoim-industrial-website 的旧代码），**不会**改变线上内容（仍是旧站），但会产生一次新的生产部署记录——这是 Vercel 连接仓库的正常行为；若业主不希望立即发生，可在连接前先确认。
  4. 连好之后由代理推一个空提交到 `new-site` 触发 Preview：
     `git commit --allow-empty -m "chore: trigger preview for new-site" && git push origin new-site`
     （只影响 `new-site`，不触碰 `main`、不触发生产）。
  5. **部署保护**：项目默认别名 302 到 `vercel.com/sso-api`，Preview URL 很可能同样被 SSO 保护。为了让代理用 `curl -x http://127.0.0.1:7899` 自动验证，业主需二选一：
     - Vercel → 项目 → Settings → Deployment Protection → 关闭（或仅对 Preview 关闭）；或
     - 开启 **Protection Bypass for Automation**，把生成的 secret 写入本机环境变量（例如 `$env:VERCEL_BYPASS_TOKEN`）而不是聊天窗口，代理可读取使用。
     否则只能由业主在浏览器里人工查看 Preview 并确认。