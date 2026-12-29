/**
 * PM2 进程配置（部署到自有服务器时使用）
 *   pm2 start ecosystem.config.cjs
 *   pm2 save && pm2 startup
 * 目录按服务器实际路径修改，默认 /www/wwwroot/jumoim-node
 */
module.exports = {
  apps: [
    {
      name: "jumoim",
      script: "server.js",
      cwd: "/www/wwwroot/jumoim-node",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3312,
        HOSTNAME: "127.0.0.1",
      },
      max_memory_restart: "300M",
      out_file: "/www/wwwlogs/jumoim-node.out.log",
      error_file: "/www/wwwlogs/jumoim-node.err.log",
    },
  ],
};