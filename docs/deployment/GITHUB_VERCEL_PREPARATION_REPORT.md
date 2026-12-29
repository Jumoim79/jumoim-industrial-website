# Phase 1 报告索引（GitHub / Vercel 发布准备）

任务书引用了 `docs/deployment/GITHUB_VERCEL_PREPARATION_REPORT.md`。Phase 1 实际产出的完整报告是
[`docs/RELEASE_AUDIT.md`](../RELEASE_AUDIT.md)，本文件作为索引保留，内容摘要如下（详情以 RELEASE_AUDIT.md 为准）：

- 备份：`D:\JUMOIM_SYSTEM\_backups\jumoim-production-20261229-000826.zip`（62.1 MB，582 文件；排除 `.env*`、`.git`、`node_modules`、`.next`、`out`、`deploy\dist`）
- Git 基线：`master` / `43424c9`，未改写历史
- 安全审计：`.env*` 未被跟踪；无密钥/Token/私钥/日志/数据库文件；`package.json` ↔ `package-lock.json` 一致；`npm ci` 通过
- `.gitignore`：追加 `.env` / `.env.*` / `!.env.example`、`/out/`、`/.vercel/`、`/deploy/dist/`、`/_archive/`、`/_quarantine/`、`*.log`、`*.tmp`、`Thumbs.db`
- 构建目标：`npm run build`（Vercel 原生，无 `output`）、`npm run build:node`（standalone）、`npm run build:static`（`out/`）；三者均验证通过
- 旧配置隔离：`components.json`、`tailwind.config.ts`、`scripts/patch-pkg.mjs` → `_quarantine/legacy-config/`
- SEO / 11 语言 / 旧路由 308 / 404 全部保留并冒烟通过