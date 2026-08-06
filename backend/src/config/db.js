const { sequelize } = require("../models");

async function connectDatabase() {
  try {
    await sequelize.authenticate();

    // In production rely on migrations. Allow optional sync during development
    // by setting `SEQUELIZE_SYNC=true` in your environment (for quick local
    // development only). Avoid `sync()` in production to prevent data loss.
    if (process.env.SEQUELIZE_SYNC === "true") {
      console.warn("SEQUELIZE_SYNC is enabled — running sequelize.sync() (development only)");
      await sequelize.sync();
    }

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
    return sequelize;
  } catch (error) {
    console.error("Database connection failed:", error.message);
    throw error;
  }
}

async function disconnectDatabase() {
  await sequelize.close();
}

process.on("SIGINT", async () => {
  await disconnectDatabase();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDatabase();
  process.exit(0);
});

module.exports = {
  connectDatabase,
  disconnectDatabase,
};
