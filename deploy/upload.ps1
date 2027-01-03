<#
  在本机（Windows）执行：上传安装包到服务器并远程部署。
  用法：
    powershell -ExecutionPolicy Bypass -File deploy\upload.ps1 -Server 1.2.3.4 -User root -Port 22
  前提：
    - 服务器已加入本机公钥（~/.ssh/id_ed25519.pub）到 /root/.ssh/authorized_keys（或 www）
    - 服务器已安装 Node.js >= 20（宝塔：软件商店 → Node.js 版本管理器）
#>
param(
  [Parameter(Mandatory = $true)][string]$Server,
  [string]$User = "root",
  [int]$Port = 22
)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$zip = Join-Path $root "deploy\dist\jumoim-node.zip"
if (-not (Test-Path $zip)) { throw "找不到 $zip，请先执行 build:node 并打包（见 deploy\DEPLOY.md）" }

Write-Host "[1/4] 上传安装包 (19 MB)…"
scp -P $Port $zip "$User@$($Server):/tmp/jumoim-node.zip"
Write-Host "[2/4] 上传部署脚本与 Nginx 配置…"
scp -P $Port (Join-Path $root "deploy\remote-deploy.sh") "$User@$($Server):/tmp/jumoim-remote-deploy.sh"
scp -P $Port (Join-Path $root "deploy\nginx\jumoim-proxy.conf") "$User@$($Server):/tmp/jumoim-proxy.conf"
Write-Host "[3/4] 服务器上执行部署（备份 → 解压 → PM2 → 自检）…"
ssh -p $Port "$User@$($Server)" "sed -i 's/\r$//' /tmp/jumoim-remote-deploy.sh; bash /tmp/jumoim-remote-deploy.sh /tmp/jumoim-node.zip"
Write-Host "[4/4] 完成。若尚未配置 Nginx 反代，请把 /tmp/jumoim-proxy.conf 加入站点配置并 nginx -s reload。"