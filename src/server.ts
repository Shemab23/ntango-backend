import "dotenv/config";
import { getEnv } from "./db/env";
import { app } from "./app";
import { closeDb } from "./db";

const env = getEnv();

const server = app.listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT}`);
});

async function shutdown() {
  server.close(async () => {
    await closeDb();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
