import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL);

const columns = await sql`
  SELECT column_name, data_type 
  FROM information_schema.columns 
  WHERE table_name = 'cafe_items'
`;
console.log("CAFE_ITEMS COLUMNS:", columns);

const tables = await sql`
  SELECT table_name 
  FROM information_schema.tables 
  WHERE table_schema = 'public'
`;
console.log("TABLES:", tables.map(t => t.table_name));

process.exit(0);