// Entry point — loads environment variables and starts the server

require("dotenv").config();
const prisma = require("./backend/src/config/db");
const app = require("./backend/src/app");

async function startServer() {
  try {
    await prisma.connectDatabase();

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`DevBlog server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start because the database connection failed.");
    process.exit(1);
  }
}

startServer();