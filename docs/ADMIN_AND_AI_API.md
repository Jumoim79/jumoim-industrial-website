# 后台（CMS）与 AI 更新接口

站点新增了两个东西：

1. **网页后台 `/admin`**：登录后直接编辑 11 个语种的 `site` / `cases` 文案 JSON，支持校验、格式化、保存。
2. **HTTP API `/api/admin/content`**：给 AI 软件 / 自动化脚本用（Bearer Token），支持整文件替换或按路径改单个字段。

两者共用同一套鉴权与存储层（`src/lib/admin/`）。

## 1. 两种存储模式

| 模式 | 触发条件 | 保存行为 | 适用 |
| --- | --- | --- | --- |
| **本地** | 未配置 `GITHUB_TOKEN` | 直接写本机 `src/content/{site,cases}/{locale}.json` | 你在本机用 `npm run dev` 或 `npx next start` 打开 `/admin`；改完再提交推送 |
| **GitHub** | 配置了 `GITHUB_TOKEN`（+ 可选 `GITHUB_REPO` / `GITHUB_BRANCH`） | 通过 GitHub Contents API 提交到仓库，Vercel 自动重新部署 | 线上 Vercel 后台（Vercel 文件系统只读，必须走 GitHub） |

> 注意：`GITHUB_BRANCH` 默认 `main`，**提交到 main 会触发生产部署**。只想改预览分支请设为 `new-site`。

## 2. 需要配置的环境变量（Vercel → 项目 → Settings → Environment Variables）

| 变量 | 必需 | 说明 |
| --- | --- | --- |
| `ADMIN_PASSWORD` | 线上后台必需 | `/admin` 登录密码；不设置时后台锁定（登录接口返回 503） |
| `ADMIN_SESSION_SECRET` | 建议 | 会话签名密钥（随机长字符串）；不设置则用密码派生 |
| `ADMIN_API_TOKEN` | AI API 必需 | 调用 `/api/admin/content` 的 Bearer Token；不设置则 API 返回 401 |
| `GITHUB_TOKEN` | 线上保存必需 | GitHub fine-grained PAT，只给 `Jumoim79/jumoim-industrial-website` 的 **Contents: Read and write** |
| `GITHUB_REPO` | 可选 | 默认 `Jumoim79/jumoim-industrial-website` |
| `GITHUB_BRANCH` | 可选 | 默认 `main`（= 生产）；预览分支用 `new-site` |

本地开发可以不配任何变量：`npm run dev` 后打开 `http://localhost:3000/admin`，**本地模式下若 `ADMIN_PASSWORD` 为空**，请先在本机 `.env.local` 里设置 `ADMIN_PASSWORD=xxx`（`.env.local` 已被 `.gitignore` 忽略，不会提交）。

## 3. 后台界面用法（/admin）

1. 打开 `http://<站点>/admin`，输入 `ADMIN_PASSWORD` 登录（会话 Cookie 12 小时有效）。
2. 左侧列出 22 个文件：`site/en … site/sv`（全站文案）、`cases/en … cases/sv`（6 篇案例）。
3. 编辑器里是标准 JSON。常用按钮：**校验 JSON**、**格式化**、**重新加载**、**保存修改**（可填提交说明）。
4. 保存后：GitHub 模式会显示提交 SHA 与分支（Vercel 自动部署）；本地模式会写文件，需要重新 `npm run build` 或重启预览。
5. 页面右侧有 `X-Robots-Tag: noindex`、`robots.txt` 也已屏蔽 `/admin` 与 `/api`，不会被搜索引擎收录。

## 4. AI / 脚本调用接口

### 4.1 读取

```bash
curl -s -H "Authorization: Bearer $ADMIN_API_TOKEN" \
  "https://www.jumoim.com/api/admin/content?file=site/en"
```

返回：`{ ok, file, path, mode, sha, content }`。

### 4.2 按路径改字段（推荐给 AI）

```bash
curl -s -X POST "https://www.jumoim.com/api/admin/content" \
  -H "Authorization: Bearer $ADMIN_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "file": "site/en",
    "patch": {
      "home.hero.title": "Molds, dies and precision parts, engineered to your drawings.",
      "contact.hero.lead": "Tell us what you need built and send your drawings."
    },
    "message": "copy: refine English hero"
  }'
```

- `file`：`site/<locale>` 或 `cases/<locale>`，locale ∈ `en zh de fr ja ko es it nl pt sv`。
- `patch`：键为点路径（数组用数字下标，如 `home.hero.bullets.0`），值直接替换。
- `message`：可选，GitHub 提交说明（默认自动生成）。

### 4.3 整文件替换

```bash
curl -s -X POST "https://www.jumoim.com/api/admin/content" \
  -H "Authorization: Bearer $ADMIN_API_TOKEN" -H "Content-Type: application/json" \
  -d "$(jq -n --slurpfile c new-en.json '{file:"site/en", content:$c[0], message:"content: full update en"}')"
```

### 4.4 返回

```json
{ "ok": true, "file": "site/en", "changed": ["home"], "mode": "github",
  "sha": "...", "commit": "abc1234...", "branch": "main", "repo": "Jumoim79/jumoim-industrial-website" }
```

内容无变化时返回 `{ ok: true, changed: [], note: "内容未变化，未提交" }`。错误返回 `{ ok: false, error: "..." }` + 4xx/5xx。

### 4.5 列出文件

```bash
curl -s -H "Authorization: Bearer $ADMIN_API_TOKEN" https://www.jumoim.com/api/admin/files
```

## 5. 内容 JSON 结构速查（给 AI 写文案时参考）

- `src/content/site/en.json`
  - `meta.pages.<page>.{title,description}` —— 每个页面的 `<title>` / meta description
  - `nav`, `common`, `footer`, `notFound` —— 导航、按钮、页脚、404
  - `divisions.<key>.{name,summary,points[]}` —— 三大业务/五条产品线卡片
  - `home.{hero,statLabels,capabilities,process,advantages,industries,cases,quality,cta}`
  - `pages.<page>.{hero.eyebrow, hero.title, hero.lead, blocks[]}` —— 8 个内容页（plasticMold、conformalCooling、metalMold、cnc、metal3d、capabilities、quality、about）
    - `blocks[]` 的 `type` 只能是：`prose`、`cards`、`table`、`steps`、`groups`、`checklist`、`list`、`faq`（不要改 `type`，改里面的文字）
  - `cases.{hero,note,filters,labels}`, `contact.{hero,channels,checklist,nda,form}`
- `src/content/cases/en.json` → `items.<slug>.{title,sector,summary,scope,challenge,approach,verification,outcome,specs[3]}`
  - slug 固定 6 个：`conformal-cooling-insert`、`multi-cavity-injection-mold`、`progressive-stamping-die`、`five-axis-cnc-housing`、`metal-printed-insert`、`integrated-tooling-program`（见 `src/content/cases/registry.ts`）
- 英文 `en` 是源语言：其它语言缺键自动回退显示英文；新增键时请同时加到 11 个语言文件（或只在 en 加，其它语言先回退）。
- 不要在 JSON 里改结构键名、数组长度（除非同时改渲染代码）；改完可跑 `node scripts/validate-content.mjs` 校验 22 个文件结构一致。

## 6. 安全说明

- `/admin` 与 `/api/admin/*` 使用：密码登录 → HMAC 签名 Cookie（HttpOnly、SameSite=Lax；生产环境加 Secure）；API 使用 `Authorization: Bearer` 常量时间比较。
- 不要把 `ADMIN_PASSWORD` / `ADMIN_API_TOKEN` / `GITHUB_TOKEN` 写进仓库或聊天；只放在 Vercel 环境变量与本机 `.env.local`（已被忽略）。
- 如怀疑泄露：在 Vercel 改掉这三个变量即可立即失效。
- 本地模式没有额外的 IP 限制，请只在信任的本机运行 `next start` / `dev`。