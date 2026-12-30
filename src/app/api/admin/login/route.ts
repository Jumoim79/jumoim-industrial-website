import { NextRequest, NextResponse } from "next/server";
import { adminPassword, clearSessionCookieHeader, safeEqual, sessionCookieHeader } from "@/lib/admin/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const expected = adminPassword();
  if (!expected) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_PASSWORD 未设置，后台已锁定（请在环境变量中配置）。" },
      { status: 503 },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: string };
    password = (body.password ?? "").trim();
  } catch {
    return NextResponse.json({ ok: false, error: "请求格式错误" }, { status: 400 });
  }

  if (!safeEqual(password, expected)) {
    return NextResponse.json({ ok: false, error: "密码不正确" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", sessionCookieHeader());
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", clearSessionCookieHeader());
  return response;
}