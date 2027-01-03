# JUMOIM 新站部署手册（自有服务器 / 宝塔）

> 站点包含 `/admin` 内容后台与 `/api/admin/*` 接口（Node 运行时），所以自托管**必须用 Node 版安装包**（`npm run build:node` → `.next/standalone`）。
> 纯静态导出（`build:static`）已不再提供：Next 的静态导出不支持带 POST 的 Route Handler。（Vercel 部署不受影响，走默认 `npm run build`。）

## 1. 安装包（已打好，可直接上传）

| 文件 | 说明 |
| --- | --- |
| `deploy/dist/jumoim-node.zip` | 约 19.4 MB，2464 个文件：`server.js` + 精简 `node_modules` + `.next/static` + `public` + `ecosystem.config.cjs`（PM2）+ `nginx/jumoim-proxy.conf` + 本手册。**自带全部依赖，服务器不需要 `npm install`**。 |
| `deploy/remote-deploy.sh` | 服务器端一键脚本：校验 Node≥20 → 备份旧目录（`/www/backup/`）→ 解压到 `/www/wwwroot/jumoim-node` → PM2 启动/重载 → `curl` 自检。 |
| `deploy/upload.ps1` | 本机一条命令：`scp` 上传 + `ssh` 远程执行上面的脚本。 |
| `deploy/nginx/jumoim-proxy.conf` | Nginx 反代到 `127.0.0.1:3312`（证书与 HTTPS 由宝塔/ certbot 负责）。 |

重新打包（改了代码/内容之后）：

```powershell
cd D:\JUMOIM_SYSTEM\jumoim-production
npm run build:node
# 重新组装 deploy\dist\node-build 并压缩
$dst='deploy\dist\node-build'; Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
Copy-Item .next\standalone $dst -Recurse
Copy-Item .next\static "$dst\.next\static" -Recurse
Copy-Item public "$dst\public" -Recurse
Copy-Item deploy\ecosystem.config.cjs,deploy\DEPLOY.md $dst -Force
Copy-Item deploy\nginx "$dst\nginx" -Recurse
powershell -ExecutionPolicy Bypass -File scripts\make-zips.ps1
```

## 2. 服务器要求

- Linux（CentOS/Ubuntu 均可），宝塔面板或纯命令行都行
- **Node.js ≥ 20**（宝塔：软件商店 → Node.js 版本管理器；或命令行装 Node 20 LTS）
- `unzip`、`curl`、`pm2`（脚本会自动 `npm i -g pm2`）
- 服务器已加入本机公钥（`C:\Users\jury03\.ssh\id_ed25519.pub` 的内容追加到 `/root/.ssh/authorized_keys`，`chmod 600`）
- Nginx（宝塔自带）；域名 `jumoim.com` / `www.jumoim.com` 的 **A 记录指向这台服务器的 IP**（当前 DNS 指向 Vercel `76.76.21.164`，若要自托管需改 A 记录，或在服务器上按 `/tmp/jumoim-proxy.conf` 配置后切换 DNS）

## 3. 一条命令上传部署（拿到 IP 之后）

```powershell
cd D:\JUMOIM_SYSTEM\jumoim-production
powershell -ExecutionPolicy Bypass -File deploy\upload.ps1 -Server 你的服务器IP -User root -Port 22
```

脚本做的事：上传 → 备份旧部署到 `/www/backup/jumoim-node-<时间>.tgz` → 解压到 `/www/wwwroot/jumoim-node` → PM2 启动并 `pm2 save` → 自检 `http://127.0.0.1:3312/zh` 必须 200。

## 4. Nginx 反代（宝塔图形方式）

1. 面板 → 网站 → 添加站点 `jumoim.com`（不需要 PHP/数据库），根目录随意（如 `/www/wwwroot/jumoim.com`）。
2. 网站 → 设置 → 配置文件：把 `deploy/nginx/jumoim-proxy.conf` 里 `server { … }` 内容合并进去（保留宝塔的 `listen`/`ssl` 相关行；若宝塔已生成 `location ~ .*\.(gif|jpg...)` 请删掉，避免抢走请求）。
3. 保存（宝塔会自动 `nginx -t`）；或命令行：`cp /tmp/jumoim-proxy.conf /etc/nginx/conf.d/jumoim.conf && nginx -t && nginx -s reload`。
4. SSL：宝塔 → 网站 → SSL → Let's Encrypt 申请并开启「强制 HTTPS」。

## 5. 可选：后台与 AI 接口环境变量

在 `/www/wwwroot/jumoim-node/.env.production` 写入（PM2 重启后生效；不要写进仓库）：

```
ADMIN_PASSWORD=你的后台密码
ADMIN_SESSION_SECRET=随机长字符串
ADMIN_API_TOKEN=AI写入接口的BearerToken
GITHUB_TOKEN=github_pat_xxx        # 可选：配置后 /admin 保存会提交到 GitHub
GITHUB_REPO=Jumoim79/jumoim-industrial-website
GITHUB_BRANCH=new-site             # 或 main
```

之后 `pm2 restart jumoim --update-env`。未配置时：站点正常运行，`/admin` 登录返回「未配置」，`/api/admin/*` 返回 401。详见 `docs/ADMIN_AND_AI_API.md`。

## 6. 验证清单（部署后）

```bash
curl -sI http://127.0.0.1:3312/            # 308 -> /en
curl -sI http://127.0.0.1:3312/zh          # 200
curl -s  https://www.jumoim.com/zh | grep -o '<title>[^<]*'
curl -sI https://www.jumoim.com/en/rfq     # 308 -> /en/contact
curl -sI https://www.jumoim.com/zh/mold    # 308 -> /zh/plastic-mold
curl -sI https://www.jumoim.com/en/case-studies/metal-printed-insert  # 404（旧案例已下架）
curl -s  https://www.jumoim.com/sitemap.xml | grep -c '<loc>'   # 176
curl -sI https://www.jumoim.com/admin      # 200（且带 X-Robots-Tag: noindex）
```

## 7. 回滚

```bash
rm -rf /www/wwwroot/jumoim-node && mv /www/wwwroot/jumoim-node.old-<时间> /www/wwwroot/jumoim-node && pm2 restart jumoim
# 或从备份包： mkdir -p /www/wwwroot/jumoim-node && tar -xzf /www/backup/jumoim-node-<时间>.tgz -C /www/wwwroot/jumoim-node && pm2 restart jumoim
```

## 8. 备选：Vercel（GitHub 连接）

Vercel 用默认 `npm run build`、Install `npm ci`、Output Directory 留空、Node 22.x、不设环境变量即可（详见 `docs/deployment/FINAL_STATUS.md` 第 7 节）。