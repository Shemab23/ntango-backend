import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import "dotenv";
import { databaseUrl } from "./src/db";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl ?? "",
  },
});
