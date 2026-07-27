import { drizzle } from "drizzle-orm/node-postgres";
import 'dotenv/config';
import pg from "pg";
import * as schema from "@shared/schema";
import { c } from "node_modules/vite/dist/node/types.d-aGj9QkWt";

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
client.connect().then(() => {
  console.log("Connected to PostgreSQL database");
}).catch((err) => {
  console.error("Failed to connect to PostgreSQL database:", err);
});
export const db = drizzle(pool, { schema });
