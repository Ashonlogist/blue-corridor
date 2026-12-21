import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "bc_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MIN_SECRET_LENGTH = 8;

function readSecret(): string | null {
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return secret && secret.length >= MIN_SECRET_LENGTH ? secret : null;
}

export function isPasswordConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= MIN_SECRET_LENGTH);
}

function hmac(payload: string, secret: string): string {
  return createHmac("sha256", `ankobra-admin:${secret}`).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function verifyPassword(candidate: string): boolean {
  if (!isPasswordConfigured()) return false;
  const expected = process.env.ADMIN_PASSWORD as string;
  // Hash both sides so the comparison is constant-time regardless of length.
  const a = createHmac("sha256", "ankobra-password").update(candidate).digest();
  const b = createHmac("sha256", "ankobra-password").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function createSessionToken(): string | null {
  const secret = readSecret();
  if (!secret) return null;
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = String(expiresAt);
  return `${payload}.${hmac(payload, secret)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const secret = readSecret();
  if (!secret) return false;
  const separator = token.indexOf(".");
  if (separator <= 0) return false;
  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!signature || signature.length !== 64) return false;
  if (!safeEqual(signature, hmac(payload, secret))) return false;
  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export function sessionCookieOptions(isSecure: boolean, maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isSecure,
    path: "/",
    maxAge,
  };
}

/**
 * Cookies must be Secure on HTTPS, but a Secure cookie sent over plain HTTP is
 * discarded by the browser — the classic "login then instantly bounced" bug.
 */
export function requestIsSecure(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}
