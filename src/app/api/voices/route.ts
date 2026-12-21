import { randomBytes } from "node:crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { voices } from "@/db/schema";
import { getApprovedVoices, toPublicVoice } from "@/lib/voices";
import { REGIONS, STAKEHOLDER_GROUPS, VOICE_TOPICS } from "@/lib/project-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const topicValues = VOICE_TOPICS.map((topic) => topic.value) as [string, ...string[]];

const voiceSchema = z.object({
  stakeholderGroup: z.enum(STAKEHOLDER_GROUPS),
  region: z.enum(REGIONS),
  topic: z.enum(topicValues),
  message: z.string().trim().min(40, "Please share at least 40 characters so the contribution has enough context.").max(1800),
  noIdentifiers: z.boolean().refine((value) => value, "Please confirm that your contribution contains no names, contact details or accusations."),
});

export async function GET(request: NextRequest) {
  const topic = request.nextUrl.searchParams.get("topic");
  let result = await getApprovedVoices();
  if (topic && VOICE_TOPICS.some((item) => item.value === topic)) {
    result = result.filter((voice) => voice.topic === topic);
  }
  return Response.json({ voices: result, total: result.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = voiceSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Please check your contribution and try again." },
      { status: 400 },
    );
  }

  const input = parsed.data;
  const referenceCode = `BC-${randomBytes(4).toString("hex").toUpperCase()}`;

  try {
    const [row] = await getDb().insert(voices).values({
      referenceCode,
      stakeholderGroup: input.stakeholderGroup,
      region: input.region,
      topic: input.topic,
      message: input.message,
      status: "pending",
    }).returning();

    return Response.json({ voice: toPublicVoice(row), status: "pending" }, { status: 201 });
  } catch (error) {
    logDatabaseError("save voice", error);
    return Response.json(
      { error: "Your contribution could not be saved right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}