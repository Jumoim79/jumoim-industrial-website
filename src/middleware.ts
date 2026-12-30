import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/** Canonical routes that replaced the previous site structure. */
const legacyRoutes: Record<string, string> = {
  mold: "/plastic-mold",
  "plastic-mold-mold": "/plastic-mold",
  "metal-tooling": "/metal-mold",
  cnc: "/cnc-machining",
  "quality-control": "/quality",
  rfq: "/contact",
  services: "/capabilities",
  production: "/capabilities",
  "ai-case": "/case-studies",
  "ai-pages": "/",
  blog: "/case-studies",
  editor: "/",
};

const PUBLIC_FILE = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|txt|xml|json|webmanifest|woff2?|ttf|css|js|map|pdf|mp4)$/i;

function detectLocale(request: NextRequest): string {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && (locales as readonly string[]).includes(cookie)) return cookie;

  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if ((locales as readonly string[]).includes(base)) return base;
  }
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    PUBLIC_FILE.test(pathname) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  const hasLocale = first !== undefined && (locales as readonly string[]).includes(first);

  const url = request.nextUrl.clone();
  url.search = search;

  if (hasLocale) {
    const rest = segments.slice(1);
    if (rest.length > 0 && legacyRoutes[rest[0]]) {
      url.pathname = `/${first}${legacyRoutes[rest[0]]}`;
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  const locale = detectLocale(request);
  if (first !== undefined && legacyRoutes[first]) {
    url.pathname = `/${locale}${legacyRoutes[first]}`;
    return NextResponse.redirect(url, 308);
  }

  url.pathname = first === undefined ? `/${locale}` : `/${locale}/${segments.join("/")}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};