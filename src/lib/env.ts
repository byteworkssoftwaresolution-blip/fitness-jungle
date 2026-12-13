import { z } from "zod";

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().startsWith("postgres"),
  BETTER_AUTH_SECRET: z.string().min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
  BETTER_AUTH_URL: z.string().url(),
  BREVO_API_KEY: z.string().optional().default(""),
  BREVO_FROM_EMAIL: z.string().optional().default(""),
  ADMIN_EMAIL: z.string().optional().default(""),
});

const clientEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});

const clientEnv = clientEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

const serverEnv =
  typeof window === "undefined"
    ? serverEnvSchema.parse({
        DATABASE_URL: process.env.DATABASE_URL,
        BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
        BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
        BREVO_API_KEY: process.env.BREVO_API_KEY,
        BREVO_FROM_EMAIL: process.env.BREVO_FROM_EMAIL,
        ADMIN_EMAIL: process.env.ADMIN_EMAIL,
      })
    : (null as never);

export const env = {
  ...clientEnv,
  get server() {
    if (!serverEnv) throw new Error("Server env accessed on client");
    return serverEnv;
  },
};