import "dotenv/config";
import { closeDb, getDb } from "./index";
import { users } from "./schema";

async function main() {
  const db = getDb();
  const existing = await db.select().from(users).limit(1);
  if (existing.length > 0) {
    console.log("Seed skipped: a user already exists.");
  } else {
    await db.insert(users).values({ name: "Bruno Shema", age: 23 });
    console.log("Seeded user: Bruno Shema");
  }
  await closeDb();
}

main().catch(async (error) => {
  console.error(error);
  await closeDb();
  process.exit(1);
});
