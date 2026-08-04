// Prisma client — single shared connection used across the app
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function connectDatabase() {
  try {
    await prisma.$connect();

    const databaseUrl = process.env.DATABASE_URL || "";
    const host = databaseUrl.match(/@([^:/]+)(?::\d+)?\//)?.[1] || "unknown";
    const databaseName = databaseUrl.match(/\/([a-zA-Z0-9_]+)(?:\?|$)/)?.[1] || "unknown";

    console.log(`Database connected successfully to ${host}/${databaseName}`);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

connectDatabase();

module.exports = prisma;