import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  SESSION_COOKIE,
  createSessionToken,
  isPasswordConfigured,
  requestIsSecure,
  verifyPassword,
} from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  password: z.string().min(1, "Enter the admin password.").max(512),
});

// Small in-memory throttle so repeated guesses are slowed down.
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 10;

function isThrottled(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

export async function POST(request: NextRequest) {
  if (!isPasswordConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured. Set ADMIN_PASSWORD in the environment, then restart." },
      { status: 503 },
    );
  }

  const clientKey = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (isThrottled(clientKey)) {
    return NextResponse.json({ error: "Too many attempts. Wait a minute and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter the admin password." }, { status: 400 });
  }

  if (!verifyPassword(parsed.data.password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "No session secret available. Set SESSION_SECRET or ADMIN_PASSWORD." },
      { status: 503 },
    );
  }

  attempts.delete(clientKey);

  const response = NextResponse.json({ ok: true, redirectTo: "/admin" });
  response.cookies.set(SESSION_COOKIE, token, sessionCookieOptionsFor(request));
  return response;
}

function sessionCookieOptionsFor(request: NextRequest) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: requestIsSecure(request),
    path: "/",
    maxAge: 60 * 60 * 8,
  };
}
