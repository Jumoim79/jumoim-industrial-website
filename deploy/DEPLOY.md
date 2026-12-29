# JUMOIM 新站部署手册（自有服务器 / 宝塔）

站点是**纯静态预渲染**（11 语言 × 11 页面 + 6 篇案例，全部 SSG），所以有两种等价的部署方式，任选其一：

| 方案 | 适用 | 服务器需要 | 包 |
| --- | --- | --- | --- |
| **A. 纯静态（推荐）** | 宝塔 / Nginx 网站 / 对象存储 | 只有 Nginx，**不需要 Node.js / PM2** | `deploy/dist/jumoim-static.zip`（解压到网站根目录） |
| B. Node 服务 | 想完全沿用 Next 的 middleware（语言检测 + 旧链接重定向） | Node.js ≥ 20 + PM2 | `deploy/dist/jumoim-node.zip`（含 `.next/standalone`、静态资源、PM2 配置） |

两种方案的页面、SEO、表单（纯前端 + mailto/wa.me）行为完全一致；
差别只在「根路径语言跳转」和「旧链接 301」由谁执行：方案 A 由 Nginx（`deploy/nginx/jumoim-static.conf`），方案 B 由站点 middleware（`deploy/nginx/jumoim-proxy.conf` 只做反代）。

---

## 0. 我这边需要你提供的信息（SSH 方式上传用）

1. 服务器 **IP 或域名**
2. **SSH 端口**（默认 22）
3. **SSH 用户名**（如 `root` 或 `www`）
4. 当前 `jumoim.com` 网站文件在服务器上的目录（宝塔通常是 `/www/wwwroot/jumoim.com`）
5. 是否有 **宝塔面板**；服务器上是否装了 **Node.js ≥ 18**（`node -v`）

然后把下面这把公钥加到服务器（宝塔：终端里执行；或面板 → 终端）：

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEqzB0ReuJgD1/mJa+a7f2iwD1jR4BUTnKKnyllhLBD3 juoim79@gmail.com' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

公钥贴好、信息给我之后，我会：SSH 登录 → 备份旧站目录 → 上传并解压 → 写入 Nginx 配置 → `nginx -t && reload` → `curl` 逐项验证（语言跳转 / 301 / hreflang / sitemap / 404）。

> 不想给 SSH 也可以：你自己按下面第 3 节的命令执行，或把 zip 上传到宝塔「文件」→ 解压即可。

---

## 1. 本地打包命令（已生成好的包在 `deploy/dist/`）

```powershell
cd D:\JUMOIM_SYSTEM\jumoim-production

# 方案 A：静态导出 → out/（约 2 MB）
npm run build:static

# 方案 B：Node standalone → .next/standalone（默认 npm run build 是 Vercel 用的标准构建，不含 standalone）
npm run build:node
```

打包脚本（可选，重新生成 zip）：

```powershell
# A
Compress-Archive -Path out\* -DestinationPath deploy\dist\jumoim-static.zip -Force
# B
$dst = "deploy\dist\node-build"
Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item .next\standalone\* $dst -Recurse -Force
Copy-Item .next\static "$dst\.next\static" -Recurse -Force
Copy-Item public "$dst\public" -Recurse -Force
Copy-Item deploy\ecosystem.config.cjs $dst -Force
Compress-Archive -Path "$dst\*" -DestinationPath deploy\dist\jumoim-node.zip -Force
```

---

## 2. 上传方式（拿到 SSH 之后）

```powershell
# 静态包
scp -P 22 deploy\dist\jumoim-static.zip root@服务器IP:/tmp/

ssh -p 22 root@服务器IP
# 服务器上：备份旧站 → 解压新站
cd /www/wwwroot
mv jumoim.com jumoim.com.bak-$(date +%Y%m%d-%H%M)
mkdir jumoim.com && cd jumoim.com
unzip -q /tmp/jumoim-static.zip
# Nginx 配置：把 deploy/nginx/jumoim-static.conf 的 map 段放 http 上下文、server 段放站点配置
nginx -t && nginx -s reload
```

宝塔图形方式：面板 → 文件 → 进入 `/www/wwwroot/jumoim.com` → 全选删除/改名备份 → 上传 `jumoim-static.zip` → 解压 → 面板 → 网站 → 设置 → 配置文件，把 `jumoim-static.conf` 的内容合并进去（保留宝塔自己的 `include` 行）→ 保存（宝塔会自动 `nginx -t`）。

---

## 3. 方案 A：纯静态（Nginx）要点

- 根目录放 `out/` 里的**全部内容**（`en/`、`zh/`…、`_next/`、`images/`、`sitemap.xml`、`robots.txt`、`404.html`）。
- `deploy/nginx/jumoim-static.conf` 已包含：
  - `map $http_accept_language $jumoim_lang` → 访问 `/` 时 302 到对应语言（默认 en）；
  - 旧链接 301：`/mold`、`/metal-tooling`、`/cnc`、`/quality-control`、`/rfq`、`/services`、`/production`、`/ai-case`、`/blog`（带不带语言前缀都覆盖）；
  - `_next/static` 一年强缓存、图片 30 天缓存、gzip、安全响应头、404 页面。
- 如果站点配置里已有宝塔生成的 `location ~ .*\.(gif|jpg|jpeg|png...)`，请删除或注释掉，避免与上面的规则冲突（否则图片会 404）。
- HTTPS：宝塔 → 网站 → SSL → Let's Encrypt 申请并开启「强制 HTTPS」；或命令行 `certbot --nginx -d jumoim.com -d www.jumoim.com`。
- 若使用 CDN/对象存储（阿里云 OSS + CDN、Cloudflare Pages）：直接上传 `out/` 全部内容，用平台的「重定向规则」复刻上面的 `/` 语言跳转与旧链接 301。

## 4. 方案 B：Node 服务要点

```bash
# /www/wwwroot/jumoim-node  （解压 jumoim-node.zip 到此）
node -v                 # 需要 ≥ 20（Tailwind v4 要求；package.json engines 已声明）
npm i -g pm2            # 未安装时
pm2 start ecosystem.config.cjs     # 监听 127.0.0.1:3312
pm2 save && pm2 startup
```
Nginx 用 `deploy/nginx/jumoim-proxy.conf` 反代到 `127.0.0.1:3312`（宝塔也可用「Node 项目」功能直接托管 `server.js`）。
Node 方案不需要 `npm install`——`.next/standalone` 已包含精简后的 `node_modules`。

## 5. 切换与回滚

- 切换前保留旧目录（`jumoim.com.bak-日期`），确认新站正常 7 天后再删除。
- 回滚：把旧目录改回原名，`nginx -s reload`。
- 本机无需保留任何状态：询价表单不落库、不依赖数据库或 SMTP（客户点「发送邮件 / WhatsApp」后由客户自己的邮件客户端发出）。

## 6. 上线后验证清单（我会自动跑一遍）

```bash
curl -sI https://jumoim.com            # 302 -> /en（或按 Accept-Language 的语言）
curl -sI -H 'Accept-Language: de' https://jumoim.com   # 302 -> /de
curl -sI https://jumoim.com/en/rfq     # 301 -> /en/contact
curl -sI https://jumoim.com/zh/mold    # 301 -> /zh/plastic-mold
curl -s  https://jumoim.com/de | grep -o '<hreflang[^>]*>' | head -3
curl -s  https://jumoim.com/sitemap.xml | grep -c '<loc>'   # 应为 187
curl -sI https://jumoim.com/en/unknown  # 404
```

## 7. 备选：Vercel（当前这台电脑无法直连）

- 本机 `api.vercel.com` 超时、Vercel CLI 未登录，所以从我这边直接 `vercel --prod` 会卡住。
- 如果仍想用 Vercel（原项目 `jumoim-production` 已关联）：把项目推到 GitHub 后在 Vercel 面板 Import；或在本机开代理后 `npx vercel login` → `npx vercel --prod`。
- Vercel 直接用默认构建：`npm run build`（不设置 `NEXT_OUTPUT`，不会产生 `output: standalone` 或 `output: export`），middleware、headers、图片优化按 Vercel 原生方式工作；不需要在 Vercel 配置任何环境变量。
- 自托管时才用 `npm run build:node`（standalone）或 `npm run build:static`（静态导出），三种构建目标互不影响。