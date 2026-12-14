"use server";

import "server-only";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { randomBytes } from "crypto";
import { requireAdmin } from "@/lib/admin";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 8 * 1024 * 1024; // 8MB

const R2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
  requestChecksumCalculation: "WHEN_REQUIRED", // THIS FIXES THE R2 ERROR
});

export async function uploadImage(formData: FormData): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  try {
    await requireAdmin();

    const file = formData.get("file");
    if (!(file instanceof File)) return { ok: false, error: "No file received." };
    
    if (!ALLOWED.includes(file.type)) {
      return { ok: false, error: "Only JPG, PNG, WebP, AVIF allowed." };
    }
    
    if (file.size > MAX_BYTES) {
      return { ok: false, error: "File is too large. Max 8MB." };
    }

    const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${ext}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    await R2.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET!,
        Key: name,
        Body: buffer,
        ContentType: file.type,
      })
    );

    return { ok: true, url: `${process.env.R2_PUBLIC_URL}/${name}` };
  } catch (error) {
    console.error("Upload error:", error);
    return { ok: false, error: "Server error during upload." };
  }
}