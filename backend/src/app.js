// Main Express application setup
// Routes get added here in later cards (auth, posts)

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware — runs on every request
app.use(cors());
app.use(express.json());

// Health check route — confirms server is running
app.get("/", (req, res) => {
  res.json({ message: "DevBlog API is running" });
});

// Routes will be added here in Card 2 (auth) and Card 3 (posts):
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/posts", require("./routes/postRoutes"));

module.exports = app;