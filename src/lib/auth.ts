import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP } from "better-auth/plugins";
import { db } from "./db";
import { env } from "./env";
import * as schema from "@/db/schema";

async function sendEmailViaBrevo(to: string, otp: string) {
  const apiKey = process.env.BREVO_API_KEY;
  const fromEmail = process.env.BREVO_FROM_EMAIL;

  // DEMO MODE: If no API key, print to terminal so you can test
  if (!apiKey || !fromEmail) {
    console.log(`\n=========================================`);
    console.log(`🚨 DEMO OTP FOR ${to}: ${otp}`);
    console.log(`=========================================\n`);
    return;
  }

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Fitness Jungle", email: fromEmail },
        to: [{ email: to }],
        subject: "Your Fitness Jungle Verification Code",
        htmlContent: `
          <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; background: #050d08; color: #ece8db; padding: 40px; border-radius: 16px;">
            <h2 style="color: #a3e635;">Fitness Jungle</h2>
            <p>Enter this code to verify your account:</p>
            <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #a3e635; padding: 20px 0;">${otp}</div>
            <p style="font-size: 12px; color: #9fb3a4;">This code expires in 5 minutes. If you didn't request this, ignore this email.</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Brevo API error:", err);
    }
  } catch (err) {
    console.error("Failed to send email:", err);
  }
}

function createAuth() {
  return betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    secret: env.server.BETTER_AUTH_SECRET,
    baseURL: env.server.BETTER_AUTH_URL,
    trustedOrigins: ["http://localhost:3000", "http://localhost:3001"],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 10,
      requireEmailVerification: true, 
    },
    plugins: [
      emailOTP({
        async sendVerificationOTP({ email, otp, type }) {
          await sendEmailViaBrevo(email, otp);
        },
        expiresIn: 300, 
        otpLength: 6,
        allowedAttempts: 3,
        sendVerificationOnSignUp: true,
      }),
    ],
            session: {
      expiresIn: 60 * 60 * 24, // 24 hours
      updateAge: 60 * 60, // 1 hour
      cookieCache: { enabled: true, maxAge: 60 * 5 },
    },
    advanced: {
      useSecureCookies: process.env.NODE_ENV === "production",
      defaultCookieAttributes: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      },
    },
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;
export function getAuth() {
  if (!_auth) _auth = createAuth();
  return _auth;
}

export type Session = ReturnType<typeof createAuth>["$Infer"]["Session"];