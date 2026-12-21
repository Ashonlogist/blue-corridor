import { boolean, date, index, integer, pgTable, serial, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

export const voices = pgTable(
  "voices",
  {
    id: serial("id").primaryKey(),
    referenceCode: varchar("reference_code", { length: 24 }).notNull().unique(),
    stakeholderGroup: varchar("stakeholder_group", { length: 80 }).notNull(),
    region: varchar("region", { length: 40 }).notNull(),
    topic: varchar("topic", { length: 40 }).notNull(),
    message: text("message").notNull(),
    status: varchar("status", { length: 30 }).notNull().default("pending"),
    reviewNote: text("review_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("voices_status_idx").on(table.status),
    index("voices_topic_idx").on(table.topic),
    index("voices_created_at_idx").on(table.createdAt),
  ],
);

export const researchInterests = pgTable(
  "research_interests",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 140 }).notNull(),
    email: varchar("email", { length: 180 }).notNull(),
    organisation: varchar("organisation", { length: 180 }),
    role: varchar("role", { length: 100 }).notNull(),
    interest: varchar("interest", { length: 100 }).notNull(),
    message: text("message"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("research_interests_email_idx").on(table.email),
    index("research_interests_interest_idx").on(table.interest),
  ],
);

export const events = pgTable(
  "events",
  {
    id: serial("id").primaryKey(),
    referenceCode: varchar("reference_code", { length: 24 }).notNull().unique(),
    title: varchar("title", { length: 180 }).notNull(),
    eventType: varchar("event_type", { length: 60 }).notNull(),
    eventDate: date("event_date"),
    location: varchar("location", { length: 180 }).notNull(),
    organiser: varchar("organiser", { length: 160 }).notNull(),
    summary: text("summary").notNull(),
    sourceUrl: text("source_url"),
    contactEmail: varchar("contact_email", { length: 180 }).notNull(),
    eventStatus: varchar("event_status", { length: 20 }).notNull(),
    status: varchar("status", { length: 30 }).notNull().default("pending"),
    reviewNote: text("review_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("events_status_idx").on(table.status),
    index("events_event_date_idx").on(table.eventDate),
    index("events_created_at_idx").on(table.createdAt),
  ],
);

export const petitions = pgTable(
  "petitions",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 100 }).notNull().unique(),
    title: text("title").notNull(),
    recipient: varchar("recipient", { length: 180 }).notNull(),
    summary: text("summary").notNull(),
    statement: text("statement").notNull(),
    targetCount: integer("target_count").notNull().default(500),
    status: varchar("status", { length: 30 }).notNull().default("demo"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
);

export const petitionSignatures = pgTable(
  "petition_signatures",
  {
    id: serial("id").primaryKey(),
    petitionId: integer("petition_id").notNull().references(() => petitions.id, { onDelete: "cascade" }),
    signerName: varchar("signer_name", { length: 140 }).notNull(),
    displayName: varchar("display_name", { length: 80 }).notNull(),
    email: varchar("email", { length: 180 }),
    region: varchar("region", { length: 60 }).notNull(),
    locality: varchar("locality", { length: 120 }),
    isNamePublic: boolean("is_name_public").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("petition_signatures_petition_idx").on(table.petitionId),
    index("petition_signatures_created_at_idx").on(table.createdAt),
    uniqueIndex("petition_signatures_petition_email_unique").on(table.petitionId, table.email),
  ],
);

export const adminAudit = pgTable(
  "admin_audit",
  {
    id: serial("id").primaryKey(),
    entityType: varchar("entity_type", { length: 20 }).notNull(),
    entityId: integer("entity_id").notNull(),
    action: varchar("action", { length: 20 }).notNull(),
    detail: text("detail"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("admin_audit_created_at_idx").on(table.createdAt)],
);

export type VoiceRow = typeof voices.$inferSelect;
export type NewVoice = typeof voices.$inferInsert;
export type ResearchInterestRow = typeof researchInterests.$inferSelect;
export type NewResearchInterest = typeof researchInterests.$inferInsert;
export type EventRow = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
export type PetitionRow = typeof petitions.$inferSelect;
export type PetitionSignatureRow = typeof petitionSignatures.$inferSelect;
export type AdminAuditRow = typeof adminAudit.$inferSelect;