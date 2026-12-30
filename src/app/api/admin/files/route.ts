import { NextRequest, NextResponse } from "next/server";
import { hasApiToken, hasSession, apiToken } from "@/lib/admin/auth";
import { contentFiles, githubConfig, storageMode } from "@/lib/admin/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!hasSession(request) && !hasApiToken(request)) {
    return NextResponse.json({ ok: false, error: "未登录" }, { status: 401 });
  }
  const config = githubConfig();
  return NextResponse.json({
    ok: true,
    mode: storageMode(),
    branch: storageMode() === "github" ? config.branch : undefined,
    repo: storageMode() === "github" ? config.repo : undefined,
    apiTokenConfigured: Boolean(apiToken()),
    files: contentFiles.map(({ key, kind, locale, path }) => ({ key, kind, locale, path })),
  });
}