import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { logDatabaseError } from "@/db/diagnostics";
import { voices, type VoiceRow } from "@/db/schema";
import type { StakeholderGroup, Region, VoiceTopic } from "@/lib/project-data";

export type PublicVoice = {
  id: string;
  referenceCode: string;
  stakeholderGroup: StakeholderGroup;
  region: Region;
  topic: VoiceTopic;
  message: string;
  createdAt: string;
};

export function toPublicVoice(row: VoiceRow): PublicVoice {
  return {
    id: `voice-${row.id}`,
    referenceCode: row.referenceCode,
    stakeholderGroup: row.stakeholderGroup as StakeholderGroup,
    region: row.region as Region,
    topic: row.topic as VoiceTopic,
    message: row.message,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function getApprovedVoices() {
  try {
    const rows = await getDb()
      .select()
      .from(voices)
      .where(and(eq(voices.status, "approved")))
      .orderBy(desc(voices.createdAt))
      .limit(100);
    return rows.map(toPublicVoice);
  } catch (error) {
    logDatabaseError("load approved voices", error);
    return [];
  }
}