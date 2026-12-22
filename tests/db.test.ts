import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { getDb, schema } from "@/db";

const { users } = schema;

describe("database", () => {
  it("stores a user and reads it back", async () => {
    const db = await getDb();
    await db.insert(users).values({ email: "ada@example.com", name: "Ada" });

    const [user] = await db.select().from(users).where(eq(users.email, "ada@example.com"));

    expect(user).toMatchObject({ name: "Ada", staffRole: null, active: true, lastSeenAt: null });
    expect(user.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(user.createdAt).toBeInstanceOf(Date);
  });

  it("starts every test with empty tables", async () => {
    const db = await getDb();
    expect(await db.select().from(users)).toEqual([]);
  });

  it("refuses an email that isn't lowercase", async () => {
    const db = await getDb();
    await expect(db.insert(users).values({ email: "Ada@example.com" })).rejects.toThrow();
  });
});
