import { NextRequest, NextResponse } from "next/server";
import { hasApiToken, hasSession } from "@/lib/admin/auth";
import {
  applyPatch,
  changedSections,
  parseFileKey,
  readContent,
  storageMode,
  writeContent,
} from "@/lib/admin/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function deny(request: NextRequest) {
  const authorized = hasSession(request) || hasApiToken(request);
  if (authorized) return null;
  return NextResponse.json(
    { ok: false, error: "未授权：需要管理员会话 Cookie 或 Authorization: Bearer <ADMIN_API_TOKEN>" },
    { status: 401 },
  );
}

/** Read one content file: GET /api/admin/content?file=site/en */
export async function GET(request: NextRequest) {
  const denied = deny(request);
  if (denied) return denied;

  const file = parseFileKey(request.nextUrl.searchParams.get("file"));
  if (!file) {
    return NextResponse.json({ ok: false, error: "未知文件，例如 file=site/en 或 file=cases/de" }, { status: 400 });
  }

  try {
    const { data, sha } = await readContent(file);
    return NextResponse.json({ ok: true, file: file.key, path: file.path, mode: storageMode(), sha, content: data });
  } catch (error) {
    return NextResponse.json({ ok: false, error: (error as Error).message }, { status: 500 });
  }
}

/**
 * Update one content file. Two body shapes are accepted:
 *   { "file": "site/en", "content": { ...full document... }, "message"?: "..." }
 *   { "file": "site/en", "patch": { "home.hero.title": "New title" }, "message"?: "..." }
 * Send either the admin session cookie or `Authorization: Bearer <ADMIN_API_TOKEN>`.
 */
export async function POST(request: NextRequest) {
  const denied = deny(request);
  if (denied) return denied;

  let body: {
    file?: string;
    content?: unknown;
    patch?: Record<string, unknown>;
    message?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "请求体不是合法 JSON" }, { status: 400 });
  }

  const file = parseFileKey(body.file);
  if (!file) {
    return NextResponse.json({ ok: false, error: "未知文件，例如 file=site/en" }, { status: 400 });
  }
  const hasContent = body.content !== undefined;
  const hasPatch = body.patch !== undefined;
  if (hasContent === hasPatch) {
    return NextResponse.json({ ok: false, error: "必须且只能提供 content 或 patch 其中之一" }, { status: 400 });
  }

  try {
    const current = await readContent(file);
    let next: unknown;
    if (hasContent) {
      if (typeof body.content !== "object" || body.content === null) {
        return NextResponse.json({ ok: false, error: "content 必须是 JSON 对象" }, { status: 400 });
      }
      next = body.content;
    } else {
      if (typeof body.patch !== "object" || body.patch === null || Array.isArray(body.patch)) {
        return NextResponse.json({ ok: false, error: "patch 必须是 { \"a.b\": value } 形式的对象" }, { status: 400 });
      }
      next = applyPatch(current.data, body.patch as Record<string, unknown>);
    }

    const changed = changedSections(current.data, next);
    if (changed.length === 0) {
      return NextResponse.json({ ok: true, file: file.key, changed: [], note: "内容未变化，未提交" });
    }

    const message =
      (body.message ?? "").trim() || `content: update ${file.key} (${changed.join(", ")})`;
    const result = await writeContent(file, next, message, current.sha);
    return NextResponse.json({ ok: true, file: file.key, changed, ...result });
  } catch (error) {
    return NextResponse.json({ ok: false, error: (error as Error).message }, { status: 500 });
  }
}