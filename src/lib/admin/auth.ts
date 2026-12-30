import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE = "jumoim_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

function env(name: string): string {
  return (process.env[name] ?? "").trim();
}

/** Password for the /admin UI. Empty string = admin UI not configured. */
export function adminPassword(): string {
  return env("ADMIN_PASSWORD");
}

/** Bearer token for the AI / automation API (POST /api/admin/content). */
export function apiToken(): string {
  return env("ADMIN_API_TOKEN");
}

function sessionSecret(): string {
  return env("ADMIN_SESSION_SECRET") || adminPassword() || "jumoim-local-dev-secret";
}

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function signSession(expiresAt: number): string {
  const payload = String(expiresAt);
  const mac = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return `${payload}.${mac}`;
}

export function verifySession(value: string | undefined | null): boolean {
  if (!value) return false;
  const [payload, mac] = value.split(".");
  if (!payload || !mac) return false;
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) return false;
  const expected = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return safeEqual(mac, expected);
}

export function sessionCookieHeader(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const value = signSession(expiresAt);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function clearSessionCookieHeader(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export function hasSession(request: NextRequest): boolean {
  return verifySession(request.cookies.get(SESSION_COOKIE)?.value);
}

/** True when the request carries a valid `Authorization: Bearer <ADMIN_API_TOKEN>` header. */
export function hasApiToken(request: NextRequest): boolean {
  const expected = apiToken();
  if (!expected) return false;
  const header = request.headers.get("authorization") ?? "";
  if (!header.toLowerCase().startsWith("bearer ")) return false;
  return safeEqual(header.slice(7).trim(), expected);
}

/** True when the request may read or write admin content (cookie session or API token). */
export function isAdminRequest(request: NextRequest): boolean {
  return hasSession(request) || hasApiToken(request);
}