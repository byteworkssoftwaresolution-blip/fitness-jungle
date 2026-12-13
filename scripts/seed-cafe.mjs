import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { cafeItems } from "../src/db/schema.ts";

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

await db.insert(cafeItems).values([
  { slug: "jungle-protein-shake", name: "Jungle Protein Shake", description: "Whey, banana, peanut butter, oat milk. 32g protein.", priceCents: 24900, category: "drink" },
  { slug: "cold-brew-black", name: "Cold Brew Black", description: "18-hour steep, single origin. No sugar.", priceCents: 14900, category: "drink" },
  { slug: "grilled-chicken-bowl", name: "Grilled Chicken Bowl", description: "Chicken breast, brown rice, greens, tahini drizzle.", priceCents: 34900, category: "food" },
]);
console.log("Seeded 3 café items.");
process.exit(0);