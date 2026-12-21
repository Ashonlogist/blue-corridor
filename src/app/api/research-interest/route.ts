import { z } from "zod";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { researchInterests } from "@/db/schema";
import { REGIONS, RESEARCH_INTERESTS } from "@/lib/project-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const interestValues = RESEARCH_INTERESTS as unknown as [string, ...string[]];
const regionValues = REGIONS as unknown as [string, ...string[]];

const interestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(140),
  email: z.string().trim().email("Enter a valid email address.").max(180),
  organisation: z.string().trim().max(180).optional(),
  role: z.string().trim().min(2, "Tell us your role or area of work.").max(100),
  region: z.enum(regionValues),
  interest: z.enum(interestValues),
  message: z.string().trim().max(1200).optional(),
  consent: z.boolean().refine((value) => value, "Please confirm that we may use these details to respond to your research interest."),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = interestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." },
      { status: 400 },
    );
  }

  const input = parsed.data;
  try {
    const [row] = await getDb().insert(researchInterests).values({
      name: input.name,
      email: input.email.toLowerCase(),
      organisation: input.organisation || null,
      role: input.role,
      interest: input.interest,
      message: input.message || null,
    }).returning();

    return Response.json({ interest: { id: row.id, interest: row.interest } }, { status: 201 });
  } catch (error) {
    logDatabaseError("save research interest", error);
    return Response.json(
      { error: "Your interest could not be saved right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
