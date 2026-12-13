"use server";

import "server-only";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { randomBytes } from "crypto";
import { requireAdmin } from "@/lib/admin";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 8 * 1024 * 1024; // 8MB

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
    const dir = join(process.cwd(), "public", "uploads");
    
    // Ensure directory exists
    await mkdir(dir, { recursive: true });
    
    // Write the file
    await writeFile(join(dir, name), Buffer.from(await file.arrayBuffer()));

    return { ok: true, url: `/uploads/${name}` };
  } catch (error) {
    console.error("Upload error:", error);
    return { ok: false, error: "Server error during upload." };
  }
}