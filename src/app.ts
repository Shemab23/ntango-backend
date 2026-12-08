import cors from "cors";
import express from "express";
import helmet from "helmet";
import { isNull } from "drizzle-orm";
import { getEnv } from "./db/env";
import { getDb } from "./db";
import { users } from "./db/schema";

export const app = express();

app.use(helmet());
app.use(cors({ origin: getEnv().CORS_ORIGINS }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/users/first", async (_req, res) => {
  try {
    const rows = await getDb()
      .select()
      .from(users)
      .where(isNull(users.deletedAt))
      .limit(1);
    if (rows.length === 0) {
      res.status(404).json({ error: "No user found" });
      return;
    }
    res.json({ user: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});
