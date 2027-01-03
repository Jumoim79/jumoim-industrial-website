#!/usr/bin/env bash
# JUMOIM 新版官网 — 服务器端一键部署脚本（在服务器上以 root 执行）
#   bash /tmp/jumoim-remote-deploy.sh /tmp/jumoim-node.zip
# 作用：校验 Node>=20 → 备份旧目录 → 解压新版到 /www/wwwroot/jumoim-node → PM2 启动/重载 → 本地自检
set -euo pipefail

ZIP="${1:-/tmp/jumoim-node.zip}"
APP_DIR="/www/wwwroot/jumoim-node"
PORT=3312
TS="$(date +%Y%m%d-%H%M%S)"

command -v node >/dev/null 2>&1 || { echo "!! 服务器未安装 Node.js，请先安装 Node 20 LTS（宝塔：软件商店 → Node.js 版本管理器）"; exit 1; }
NODE_MAJOR="$(node -v | sed 's/^v//' | cut -d. -f1)"
[ "$NODE_MAJOR" -ge 20 ] || { echo "!! 需要 Node.js >= 20，当前：$(node -v)"; exit 1; }
command -v unzip >/dev/null 2>&1 || { echo "!! 缺少 unzip：apt install -y unzip 或 yum install -y unzip"; exit 1; }
[ -f "$ZIP" ] || { echo "!! 找不到安装包 $ZIP"; exit 1; }

# 1) 备份旧部署
mkdir -p /www/backup
if [ -d "$APP_DIR" ] && [ -n "$(ls -A "$APP_DIR" 2>/dev/null || true)" ]; then
  tar -czf "/www/backup/jumoim-node-$TS.tgz" -C "$APP_DIR" .
  echo "已备份旧部署 → /www/backup/jumoim-node-$TS.tgz"
fi

# 2) 解压新包到临时目录，再整体替换
NEW_DIR="${APP_DIR}.new-$TS"
rm -rf "$NEW_DIR"; mkdir -p "$NEW_DIR"
unzip -q -o "$ZIP" -d "$NEW_DIR"
mkdir -p "$APP_DIR"
if [ -d "$APP_DIR" ] && [ -n "$(ls -A "$APP_DIR" 2>/dev/null || true)" ]; then
  mv "$APP_DIR" "${APP_DIR}.old-$TS"
  mkdir -p "$APP_DIR"
  echo "旧目录已改名保留：${APP_DIR}.old-$TS"
fi
cp -a "$NEW_DIR/." "$APP_DIR/"
rm -rf "$NEW_DIR"

# 3) 可选环境变量（后台/AI 接口）——如未设置则站点正常运行、后台锁定
if [ -f "$APP_DIR/.env.production" ]; then
  echo "检测到 $APP_DIR/.env.production（由你手动放置，含 ADMIN_*/GITHUB_* 等，不会覆盖）"
fi

# 4) PM2 启动 / 重载
command -v pm2 >/dev/null 2>&1 || npm i -g pm2
cd "$APP_DIR"
PORT=$PORT HOSTNAME=127.0.0.1 pm2 startOrReload ecosystem.config.cjs --update-env || PORT=$PORT HOSTNAME=127.0.0.1 pm2 start ecosystem.config.cjs
pm2 save >/dev/null 2>&1 || true

# 5) 自检
sleep 2
CODE="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/zh" || true)"
echo "本地自检 http://127.0.0.1:$PORT/zh → HTTP $CODE"
[ "$CODE" = "200" ] || { echo "!! 自检失败，请查看： pm2 logs jumoim --lines 50"; exit 1; }

echo ""
echo "✔ 应用已启动。下一步（如尚未配置）："
echo "  1) 把 deploy/nginx/jumoim-proxy.conf 内容加到 Nginx 站点配置（宝塔：网站 → jumoim.com → 配置文件），root 不需要；"
echo "  2) 服务器上执行： nginx -t && nginx -s reload"
echo "  3) 浏览器访问 https://www.jumoim.com/zh 确认；HTTPS 证书在宝塔 SSL 里申请/续期"
echo "  4) 回滚： rm -rf $APP_DIR && mv ${APP_DIR}.old-$TS $APP_DIR && pm2 restart jumoim"