import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { ENV } from "../config/env";
import * as schema from "./schema";

if (!ENV.DB_URL){
    throw new Error("DATABASE_URL is not set in environment variables");
}

const pool = new Pool({
    connectionString: ENV.DB_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

pool.on("connect", () => {
    console.log("connected to the database");
})

pool.on("error", (err) => {
    console.error("database connection error:", err);
    process.exit(1);
})

export const db = drizzle(pool, {schema});