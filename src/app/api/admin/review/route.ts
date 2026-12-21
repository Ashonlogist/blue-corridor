import { NextRequest, NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { adminAudit, events, voices } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const reviewSchema = z.object({
  entityType: z.enum(["voice", "event"]),
  entityId: z.number().int().positive(),
  action: z.enum(["approve", "reject", "reopen"]),
  note: z.string().trim().max(400).optional(),
});

const NEXT_STATUS = {
  approve: "approved",
  reject: "rejected",
  reopen: "pending",
} as const;

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Sign in to the admin console." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid review request." }, { status: 400 });
  }

  const { entityType, entityId, action, note } = parsed.data;
  const status = NEXT_STATUS[action];
  const table = entityType === "voice" ? voices : events;

  try {
    const db = getDb();
    const updated = await db
      .update(table)
      .set({
        status,
        reviewNote: note || null,
        reviewedAt: sql`now()`,
      })
      .where(eq(table.id, entityId))
      .returning({ id: table.id });

    if (updated.length === 0) {
      return NextResponse.json({ error: "That submission no longer exists." }, { status: 404 });
    }

    await db.insert(adminAudit).values({
      entityType,
      entityId,
      action,
      detail: note || null,
    });

    return NextResponse.json({ ok: true, status });
  } catch (error) {
    logDatabaseError("save moderation action", error);
    return NextResponse.json({ error: "The moderation action could not be saved." }, { status: 500 });
  }
}
