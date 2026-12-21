import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { petitionSignatures } from "@/db/schema";
import { PETITION_REGIONS } from "@/lib/events-petitions-data";
import { ensureDemoPetition, getPetitionBySlug, getPetitionStats, getPublicSignatures } from "@/lib/events-petitions";
import { DEMO_PETITION } from "@/lib/events-petitions-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const signatureSchema = z.object({
  slug: z.string().trim().min(1),
  signerName: z.string().trim().min(2, "Please write your name.").max(140),
  email: z.string().trim().email("Enter a valid email address.").max(180).optional().or(z.literal("")),
  region: z.enum(PETITION_REGIONS),
  locality: z.string().trim().max(120).optional(),
  isNamePublic: z.boolean(),
  consent: z.boolean().refine((value) => value, "Please confirm that you support the petition statement."),
});

function isUniqueViolation(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  if ("code" in error && error.code === "23505") return true;
  if ("cause" in error) return isUniqueViolation(error.cause);
  return false;
}

function publicDisplayName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Supporter";
  if (parts.length === 1) return parts[0].slice(0, 80);
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`.slice(0, 80);
}

export async function GET(request: Request) {
  await ensureDemoPetition();
  const slug = new URL(request.url).searchParams.get("slug") || DEMO_PETITION.slug;
  const petition = await getPetitionBySlug(slug);
  if (!petition) return Response.json({ error: "Petition not found." }, { status: 404 });

  const [{ signatureCount }, signatures] = await Promise.all([
    getPetitionStats(petition.id),
    getPublicSignatures(petition.id),
  ]);

  return Response.json({
    petition: {
      slug: petition.slug,
      title: petition.title,
      recipient: petition.recipient,
      summary: petition.summary,
      statement: petition.statement,
      targetCount: petition.targetCount,
      status: petition.status,
    },
    signatureCount,
    signatures,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The submitted data was not valid JSON." }, { status: 400 });
  }

  const parsed = signatureSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check your signature and try again." }, { status: 400 });
  }

  const input = parsed.data;
  await ensureDemoPetition();
  const petition = await getPetitionBySlug(input.slug);
  if (!petition) return Response.json({ error: "Petition not found." }, { status: 404 });

  try {
    const [signature] = await getDb().insert(petitionSignatures).values({
      petitionId: petition.id,
      signerName: input.signerName,
      displayName: publicDisplayName(input.signerName),
      email: input.email ? input.email.toLowerCase() : null,
      region: input.region,
      locality: input.locality || null,
      isNamePublic: input.isNamePublic,
    }).returning();

    const { signatureCount } = await getPetitionStats(petition.id);
    return Response.json({
      signature: {
        displayName: signature.displayName,
        isNamePublic: signature.isNamePublic,
        createdAt: signature.createdAt,
      },
      signatureCount,
    }, { status: 201 });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return Response.json({ error: "This email has already signed this petition. Thank you for your support." }, { status: 409 });
    }
    logDatabaseError("save petition signature", error);
    return Response.json({ error: "Your signature could not be saved right now. Please try again." }, { status: 500 });
  }
}
