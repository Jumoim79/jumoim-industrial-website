# JUMOIM 官网 — 当前交付状态总览（2026-12 末）

项目：`D:\JUMOIM_SYSTEM\jumoim-production`　分支：本地 `master` → 远端 `new-site`　`main` 保持原样（`aa0ad53`）

## 1. 站点（11 语种，静态预渲染）

| 路由 | 说明 |
| --- | --- |
| `/{locale}` | 首页：Hero、三大业务、随形水路技术带（双联剖切对照图）、6 步流程、优势、行业、精选案例（3）、质量带（三坐标检测图）、RFQ |
| `/plastic-mold` `/conformal-cooling-mold` `/metal-mold` `/cnc-machining` `/metal-3d-printing` | 五个业务页（blocks 数据驱动：prose/cards/table/steps/groups/checklist/list/faq） |
| `/capabilities` `/quality` `/about` | 制造能力、质量、关于（“精密制造服务商”定位） |
| `/case-studies` + `/case-studies/{slug}` | **5 个新案例**（见 §2） |
| `/contact` | RFQ：生成编号 + 英文询价正文 → 邮件 / WhatsApp 人工对接（不伪造发送） |
| `/admin` `/api/admin/*` | 内容后台 + AI 更新接口（noindex，Bearer/会话鉴权） |

- 语言：en zh de fr ja ko es it nl pt sv；每页 canonical + 12 条 hreflang + x-default；JSON-LD：Organization、WebSite、BreadcrumbList、Service、FAQPage；sitemap **176 条**；robots 屏蔽 `/admin`、`/api`；旧路由 308 重定向（`/en/rfq`→`/en/contact`、`/zh/mold`→`/zh/plastic-mold` 等）。
- 外观：深墨黑 + 纸白 + **品牌红 #c71516**（与 Logo 同色）；真实 Logo（红色六边形 + JUMOIM 字标，透明 PNG + favicon.ico/ico 多尺寸 + apple-touch-icon + PWA 图标）；无外链字体/图床。

## 2. 案例（已按业主指示全部替换）

| slug | 标题 | 封面 |
| --- | --- | --- |
| `printed-conformal-cooling-insert` | 带随形水路的 3D 打印模具镶件（透明示范块 + 打印镶件实拍） | `cases/printed-conformal-cooling-insert.webp` |
| `aluminium-3d-printed-bracket` | 带拓扑优化筋位的 LPBF 打印铝制支架 | `cases/aluminium-3d-printed-bracket.webp` |
| `cnc-machined-aluminium-housing` | 五个面上均有孔的 CNC 加工铝制壳体 | `cases/cnc-machined-aluminium-housing.webp` |
| `stamping-die-set` | 用于冲压钣金件的精密冲压模具 | `cases/stamping-die-set.webp` |
| `mold-core-cnc-machining` | 大型模具型芯块的 CNC 加工 | `cases/mold-core-cnc-machining.webp` |

- 英文源 `src/content/cases/en.json`，其余 10 语种已翻译并校验；`registry.ts` 中 `featured` 前 3 个上首页；旧 6 个案例与旧图已下架（旧图归档到 `_archive/removed-case-images-2026-12/`）。
- 案例统一标注为「能力示例（非客户档案）」，NDA 下可提供真实项目记录。

## 3. 图片

- 全部本地 webp：`public/images/{cases,factory,home,services}` 共 21 张（空目录已清理）。
- 图片缓存版本统一 `?v=9`；来源与处理记录见 `docs/IMAGE_SOURCES.md`（Unsplash 实拍 + `D:\图` 原素材 + 业主提供实拍，全部经降饱和/裁切/锐化处理）。
- 复现脚本：`scripts/case-images.mjs`、`fix-images2..8.mjs`、`fetch-images.mjs`、`build-logo.mjs`。

## 4. 后台与 AI 接口（环境变量驱动，未配置也可正常运行）

- `/admin`：管理员密码登录（`ADMIN_PASSWORD`），左侧 22 个内容文件，JSON 校验/格式化/保存；本地模式写 `src/content`，配置 `GITHUB_TOKEN` 后改为 GitHub API 提交（`GITHUB_BRANCH` 默认 `main`，预览分支可设 `new-site`）。
- `GET/POST /api/admin/content`（`Authorization: Bearer $ADMIN_API_TOKEN`）：`{file, content}` 整文件替换或 `{file, patch:{"home.hero.title":"…"}}` 点路径修改。
- 文档：`docs/ADMIN_AND_AI_API.md`。

## 5. SEO 与“被快速找到”

- 站内已完成（见 §1）；验证 meta 通过环境变量注入：`GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`、`BAIDU_SITE_VERIFICATION`、`YANDEX_SITE_VERIFICATION`、`SOGOU_SITE_VERIFICATION`。
- IndexNow：`public/e4cbec7ef49085cbcd98c625236375d4.txt` + `npm run seo:indexnow`（`--dry-run` 可选）。
- 提交步骤：`docs/SEO_SUBMISSION_GUIDE.md`。

## 6. 验证（最近一次）

`node scripts/validate-content.mjs` 22 个内容文件全 ✓；`npx eslint src` 0 问题；`npm run build` 通过；本地 `next start :3314` 冒烟：11 语种首页 / 5 新案例详情 200、旧案例 slug 404、`/admin` 200、`/api/admin/files` 未登录 401、robots / manifest 200、sitemap 176 条、hreflang 12 条（head）、WebSite JSON-LD 存在。

## 7. 仍需业主本人操作（AI 无法代替）

1. GitHub 仓库 `Jumoim79/jumoim-industrial-website` 改 **Private**（Settings → Danger Zone → Change visibility），或 `gh auth login` 后由代理执行 `gh repo edit --visibility private`。`gh` 目前仍未登录。
2. 在 Vercel 现有项目 `jumoin-s-projects/jumoim-production` → Settings → Git → **Connect Git Repository** 连接该仓库（Production Branch `main`、Install `npm ci`、Build `npm run build`、Output 留空、Node 22.x、**不设环境变量**）。连接后才会生成 Preview；此前推送的 `new-site` 不会触发任何构建。注意项目 Deployment Protection 开启时 Preview 需 SSO。
3. 若启用线上后台：在 Vercel 配置 `ADMIN_PASSWORD`、`ADMIN_API_TOKEN`、`ADMIN_SESSION_SECRET`、`GITHUB_TOKEN`（建议先 `GITHUB_BRANCH=new-site` 试）。
4. GSC / Bing / 百度 添加站点 → 验证码填入对应环境变量 → 重新部署 → 提交 `https://www.jumoim.com/sitemap.xml`；上线后跑 `npm run seo:indexnow`。
5. Preview 通过并明确批准后，`git push origin new-site:main` 是快进推送（已包含旧 `main` 历史），不需要强推；届时才会触发 Production。

## 8. 远端状态

`origin/new-site = b29d9e1`（本总览追加后会有新提交）；`origin/main = aa0ad53` 未动；工作区干净。