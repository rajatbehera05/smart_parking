import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import pool from "./database.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initializeDatabase = async () => {
  try {
    console.log("🔄 Starting database initialization...");

    // Read schema.sql
    const schemaPath = path.join(__dirname, "schema.sql");
    console.log(`📖 Reading schema from: ${schemaPath}`);
    const schemaSql = await fs.readFile(schemaPath, "utf8");

    // Execute schema
    console.log("🚀 Executing schema.sql...");
    await pool.query(schemaSql);
    console.log("✅ Schema created successfully!");

    // Read seed.sql
    const seedPath = path.join(__dirname, "seed.sql");
    console.log(`📖 Reading seed data from: ${seedPath}`);
    const seedSql = await fs.readFile(seedPath, "utf8");

    // Execute seeds
    console.log("🚀 Executing seed.sql...");
    await pool.query(seedSql);
    console.log("✅ Database seeded successfully!");

    console.log("🎉 Database initialization completed successfully!");
  } catch (error) {
    console.error("❌ Database initialization failed:");
    console.error(error);
    process.exit(1);
  } finally {
    await pool.end();
    console.log("🔌 Database pool closed.");
  }
};

initializeDatabase();
