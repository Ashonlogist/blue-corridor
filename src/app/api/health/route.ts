import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ ok: true }, { headers });
  } catch (error) {
    logDatabaseError("health", error);
    return Response.json({ ok: false }, { status: 500, headers });
  }
}
