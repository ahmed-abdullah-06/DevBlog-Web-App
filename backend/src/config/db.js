// Prisma client — single shared connection used across the app
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function connectDatabase() {
  try {
    await prisma.$connect();

    const databaseUrl = process.env.DATABASE_URL || "";
    let host = "unknown";
    let databaseName = "unknown";

    try {
      const parsedUrl = new URL(databaseUrl);
      host = parsedUrl.hostname;
      databaseName = parsedUrl.pathname.replace(/^\/+/, "") || "unknown";
    } catch (error) {
      // Keep the default fallback values if the URL format is invalid.
    }

    console.log(`Database connected successfully to ${host}/${databaseName}`);
    return prisma;
  } catch (error) {
    console.error("Database connection failed:", error.message);
    throw error;
  }
}

async function disconnectDatabase() {
  await prisma.$disconnect();
}

process.on("SIGINT", async () => {
  await disconnectDatabase();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDatabase();
  process.exit(0);
});

module.exports = prisma;
module.exports.connectDatabase = connectDatabase;
module.exports.disconnectDatabase = disconnectDatabase;