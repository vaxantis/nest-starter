import { sql } from "drizzle-orm";
import { boolean, check, index, integer, jsonb, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";

const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());
const timestamptz = (name: string) => timestamp(name, { withTimezone: true });
const createdAt = () => timestamptz("created_at").notNull().defaultNow();

export const staffRole = pgEnum("staff_role", ["owner", "admin", "member"]);
export const emailStatus = pgEnum("email_status", ["sent", "failed", "skipped"]);

/** Everyone who can sign in: customers, and staff (those with a staff role). */
export const users = pgTable(
  "users",
  {
    id: id(),
    email: text("email").notNull().unique(),
    name: text("name"),
    /** Null for customers. */
    staffRole: staffRole("staff_role"),
    active: boolean("active").notNull().default(true),
    createdAt: createdAt(),
    lastSeenAt: timestamptz("last_seen_at"),
  },
  // Without this, "A@x.com" and "a@x.com" could become two accounts.
  (t) => [check("users_email_lowercase", sql`${t.email} = lower(${t.email})`)]
);

/** One row per signed-in device. */
export const sessions = pgTable(
  "sessions",
  {
    /** SHA-256 hash of the cookie token. The token itself is never stored. */
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: createdAt(),
    expiresAt: timestamptz("expires_at").notNull(),
    lastUsedAt: timestamptz("last_used_at").notNull().defaultNow(),
    revokedAt: timestamptz("revoked_at"),
    ip: text("ip"),
    /** Cut to 300 characters before it is stored. */
    userAgent: text("user_agent"),
  },
  (t) => [index("sessions_user_id_idx").on(t.userId)]
);

/** One-time sign-in codes. Only a keyed hash of the code is stored. */
export const loginCodes = pgTable(
  "login_codes",
  {
    id: id(),
    email: text("email").notNull(),
    codeHash: text("code_hash").notNull(),
    attempts: integer("attempts").notNull().default(0),
    expiresAt: timestamptz("expires_at").notNull(),
    consumedAt: timestamptz("consumed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("login_codes_email_created_at_idx").on(t.email, t.createdAt)]
);

/** Fixed-window counters, one row per limited key. */
export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStart: timestamptz("window_start").notNull(),
  count: integer("count").notNull(),
});

/** Settings that staff can change while the app runs. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamptz("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

/** Who changed what, and when. */
export const activity = pgTable(
  "activity",
  {
    id: id(),
    subjectType: text("subject_type").notNull(),
    subjectId: text("subject_id").notNull(),
    /** Null when the system did it, or when the person was deleted later. */
    actorId: text("actor_id").references(() => users.id, { onDelete: "set null" }),
    kind: text("kind").notNull(),
    body: text("body").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("activity_subject_idx").on(t.subjectType, t.subjectId, t.createdAt),
    index("activity_created_at_idx").on(t.createdAt),
  ]
);

/** One row for every email the app tried to send. */
export const emailLog = pgTable(
  "email_log",
  {
    id: id(),
    to: text("to").notNull(),
    template: text("template").notNull(),
    subject: text("subject").notNull(),
    status: emailStatus("status").notNull(),
    provider: text("provider"),
    providerMessageId: text("provider_message_id"),
    error: text("error"),
    subjectType: text("subject_type"),
    subjectId: text("subject_id"),
    createdAt: createdAt(),
  },
  (t) => [index("email_log_created_at_idx").on(t.createdAt)]
);
