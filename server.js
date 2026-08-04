// Entry point — loads environment variables and starts the server

require("dotenv").config();
require("./backend/src/config/db");
const app = require("./backend/src/app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevBlog server running on http://localhost:${PORT}`);
});