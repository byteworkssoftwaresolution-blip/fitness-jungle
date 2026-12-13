import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { plans, services, siteSettings } from "../src/db/schema.ts";
import { eq } from "drizzle-orm";

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function main() {
  // Plans
  await db.delete(plans);
  await db.insert(plans).values([
    {
      slug: "open-gym",
      name: "Open Gym",
      priceCents: 149900,
      period: "mo",
      features: ["Full gym access", "Café 10% off", "Locker + shower"],
      accent: false,
      sortOrder: 1,
    },
    {
      slug: "coached",
      name: "Coached",
      priceCents: 399900,
      period: "mo",
      features: [
        "Everything in Open Gym",
        "4 coached sessions / mo",
        "Nutrition starter plan",
        "Café 20% off",
      ],
      accent: true,
      sortOrder: 2,
    },
    {
      slug: "elite",
      name: "Elite",
      priceCents: 749900,
      period: "mo",
      features: [
        "Everything in Coached",
        "Weekly 1:1 training",
        "Custom meal plan",
        "Free daily shake",
      ],
      accent: false,
      sortOrder: 3,
    },
  ]);

  // Services
  await db.delete(services);
  await db.insert(services).values([
    { slug: "crossfit", name: "CrossFit", description: "High-intensity functional movement, every session different.", icon: "flame", sortOrder: 1 },
    { slug: "cycling", name: "Cycling", description: "Indoor cycle studio with coached intervals.", icon: "bike", sortOrder: 2 },
    { slug: "hiit", name: "HIIT", description: "Short, brutal, effective. Conditioning that transfers.", icon: "activity", sortOrder: 3 },
    { slug: "nutrition", name: "Nutrition Consulting", description: "1:1 plans built around your training and life.", icon: "apple", sortOrder: 4 },
    { slug: "personal-training", name: "Personal Training", description: "Private coaching, programmed for your goals.", icon: "user", sortOrder: 5 },
    { slug: "weight-training", name: "Weight Training", description: "Barbell fundamentals and progressive strength work.", icon: "dumbbell", sortOrder: 6 },
    { slug: "yoga", name: "Yoga", description: "Mobility, breath, and recovery in a calm studio.", icon: "yoga", sortOrder: 7 },
    { slug: "zumba", name: "Zumba", description: "Dance-based cardio that doesn't feel like cardio.", icon: "music", sortOrder: 8 },
  ]);

  // Site settings (singleton)
  const existing = await db.select().from(siteSettings).where(eq(siteSettings.id, "main"));
  if (existing.length === 0) {
    await db.insert(siteSettings).values({
      id: "main",
      phone: "",
      email: "hello@fitnessjungle.com",
      address: "1st Floor, Shopping Center, 37-38, Sector-12, Huda, Panipat, Haryana 132103",
      mapsUrl: "https://maps.google.com/?q=Fitness+Jungle+Panipat",
      instagram: "",
      facebook: "",
      whatsapp: "",
      heroTitle: "Train wild. Live strong.",
      heroSubtitle: "Panipat's premium gym — strength, functional fitness, and a café that fuels the work.",
    });
  }

  console.log("Seeded plans, services, site settings.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});