import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "smart_parking",
  password: process.env.DB_PASSWORD || "",
  port: parseInt(process.env.DB_PORT || "5432", 10),
});

pool
  .connect()
  .then((client) => {
    console.log("✅ PostgreSQL Connected Successfully to database:", process.env.DB_NAME || "smart_parking");
    client.release();
  })
  .catch((err) => {
    console.log("❌ Database Connection Failed");
    console.log(err.message);
  });

export default pool;