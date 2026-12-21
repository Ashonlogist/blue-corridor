import { randomBytes } from "node:crypto";
import { z } from "zod";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { events } from "@/db/schema";
import { EVENT_STATUSES, EVENT_TYPES } from "@/lib/events-petitions-data";
import { getApprovedEvents } from "@/lib/events-petitions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const eventSchema = z.object({
  title: z.string().trim().min(8, "Enter a clear event title.").max(180),
  eventType: z.enum(EVENT_TYPES),
  eventStatus: z.enum(EVENT_STATUSES),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  location: z.string().trim().min(3, "Enter a venue, district or online platform.").max(180),
  organiser: z.string().trim().min(2, "Enter the organising person or group.").max(160),
  summary: z.string().trim().min(40, "Add at least 40 characters describing the event and its purpose.").max(1400),
  sourceUrl: z.string().trim().url("Enter a valid source URL, including https://.").max(500).optional().or(z.literal("")),
  contactEmail: z.string().trim().email("Enter a valid contact email for moderation.").max(180),
  accuracy: z.boolean().refine((value) => value, "Please confirm that the event details are accurate to the best of your knowledge."),
}).superRefine((value, context) => {
  if (value.eventStatus === "held" && !value.eventDate) {
    context.addIssue({ code: "custom", path: ["eventDate"], message: "Add the date on which the event took place." });
  }
  if (value.eventDate && Number.isNaN(Date.parse(`${value.eventDate}T00:00:00Z`))) {
    context.addIssue({ code: "custom", path: ["eventDate"], message: "Enter a valid event date." });
  }
});

export async function GET() {
  const result = await getApprovedEvents();
  return Response.json({ events: result, total: result.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = eventSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check the event and try again." }, { status: 400 });
  }

  const input = parsed.data;
  const referenceCode = `EV-${randomBytes(4).toString("hex").toUpperCase()}`;

  try {
    const [row] = await getDb().insert(events).values({
      referenceCode,
      title: input.title,
      eventType: input.eventType,
      eventStatus: input.eventStatus,
      eventDate: input.eventDate || null,
      location: input.location,
      organiser: input.organiser,
      summary: input.summary,
      sourceUrl: input.sourceUrl || null,
      contactEmail: input.contactEmail.toLowerCase(),
      status: "pending",
    }).returning();

    return Response.json({ event: { referenceCode: row.referenceCode, title: row.title }, status: "pending" }, { status: 201 });
  } catch (error) {
    logDatabaseError("save event", error);
    return Response.json({ error: "The event could not be saved right now. Please try again." }, { status: 500 });
  }
}
