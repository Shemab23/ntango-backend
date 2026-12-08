import { z } from "zod";
import "dotenv/config";

const envSchema = z.object({
  PUBLIC_ENV: z.enum(["test", "production"]).default("test"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1),
  DATABASE_URL_TEST: z.string().min(1).optional(),
  CORS_ORIGINS: z
    .string()
    .default("http://localhost:4321")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),
});

type Env = z.infer<typeof envSchema>;

let cached: Env | null = null;

export function getEnv(): Env {
  if (cached) return cached;
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment variables:");
    console.error(z.treeifyError(parsed.error));
    process.exit(1);
  }
  cached = parsed.data;
  return cached;
}
