import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL);

const gallery = await sql`SELECT image_url FROM gallery`;
const services = await sql`SELECT name, image_url FROM services`;

console.log("--- GALLERY IMAGES ---");
console.log(gallery);
console.log("--- SERVICES IMAGES ---");
console.log(services);
process.exit(0);