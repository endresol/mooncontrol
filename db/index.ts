import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const dburi = process.env.DATABASE_URL as string;
// create the connection
const poolConnection = mysql.createPool({
  uri: dburi,
  connectionLimit: 10,
  enableKeepAlive: false,
  idleTimeout: 5000,
});

export const db = drizzle(poolConnection);
