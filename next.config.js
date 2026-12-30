/**
 * Build targets (self-hosting and Vercel stay compatible):
 *
 *   npm run build         -> standard Next.js output. No `output` override, so this is the
 *                            build Vercel expects (Vercel builds its own runtime from .next).
 *   npm run build:node    -> NEXT_OUTPUT=standalone, self-hosted Node bundle (.next/standalone)
 *                            for PM2 / systemd + Nginx reverse proxy (see deploy/DEPLOY.md).
 *   npm run build:static  -> NEXT_OUTPUT=static, static HTML export to ./out for plain Nginx
 *                            or object storage (locale redirects are then handled by Nginx,
 *                            see deploy/nginx/jumoim-static.conf).
 *
 * `next dev` is unchanged. Headers are skipped in static export because Next does not
 * support config headers in that mode.
 */
const target = process.env.NEXT_OUTPUT; // undefined | "standalone" | "static"
const isStatic = target === "static";
const isStandalone = target === "standalone";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isStandalone ? { output: "standalone" } : {}),
  ...(isStatic
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : { images: { formats: ["image/webp"] } }),
  ...(isStatic
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
              ],
            },
            {
              source: "/admin/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
            },
            {
              source: "/api/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
            },
          ];
        },
      }),
};

module.exports = nextConfig;