import { and, count, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { events, petitionSignatures, petitions, type EventRow } from "@/db/schema";
import { DEMO_PETITION } from "@/lib/events-petitions-data";

export type PublicEvent = {
  id: number;
  title: string;
  eventType: string;
  eventStatus: string;
  status: string;
  eventDate: string | null;
  location: string;
  organiser: string;
  summary: string;
  sourceUrl: string | null;
};

export function toPublicEvent(row: EventRow): PublicEvent {
  return {
    id: row.id,
    title: row.title,
    eventType: row.eventType,
    eventStatus: row.eventStatus,
    status: row.status,
    eventDate: row.eventDate,
    location: row.location,
    organiser: row.organiser,
    summary: row.summary,
    sourceUrl: row.sourceUrl,
  };
}

export async function getApprovedEvents() {
  try {
    const rows = await getDb().select().from(events).where(eq(events.status, "approved")).orderBy(desc(events.eventDate), desc(events.createdAt)).limit(100);
    return rows.map(toPublicEvent);
  } catch (error) {
    logDatabaseError("load approved events", error);
    return [];
  }
}

export async function ensureDemoPetition() {
  try {
    await getDb().insert(petitions).values({
      slug: DEMO_PETITION.slug,
      title: DEMO_PETITION.title,
      recipient: DEMO_PETITION.recipient,
      summary: DEMO_PETITION.summary,
      statement: DEMO_PETITION.statement,
      targetCount: DEMO_PETITION.targetCount,
      status: "demo",
    }).onConflictDoNothing({ target: petitions.slug });
  } catch (error) {
    logDatabaseError("seed demonstration petition", error);
  }
}

export async function getPetitionBySlug(slug: string) {
  try {
    const [petition] = await getDb().select().from(petitions).where(eq(petitions.slug, slug)).limit(1);
    return petition ?? null;
  } catch (error) {
    logDatabaseError("load petition", error);
    return null;
  }
}

export async function getPetitionStats(petitionId: number) {
  try {
    const [result] = await getDb().select({ count: count() }).from(petitionSignatures).where(eq(petitionSignatures.petitionId, petitionId));
    return { signatureCount: result?.count ?? 0 };
  } catch (error) {
    logDatabaseError("count petition signatures", error);
    return { signatureCount: 0 };
  }
}

export async function getPublicSignatures(petitionId: number) {
  try {
    return await getDb()
      .select({
        id: petitionSignatures.id,
        displayName: petitionSignatures.displayName,
        region: petitionSignatures.region,
        locality: petitionSignatures.locality,
        createdAt: petitionSignatures.createdAt,
      })
      .from(petitionSignatures)
      .where(and(eq(petitionSignatures.petitionId, petitionId), eq(petitionSignatures.isNamePublic, true)))
      .orderBy(desc(petitionSignatures.createdAt))
      .limit(50);
  } catch (error) {
    logDatabaseError("load public signatures", error);
    return [];
  }
}
