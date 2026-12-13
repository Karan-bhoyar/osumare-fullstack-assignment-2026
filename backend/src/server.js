require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const taskRoutes = require("./tasks");
const authRoutes = require("./auth");

const app = express();
app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 200 }));
app.get("/", (_req, res) => res.json({ success: true, message: "Osumare Task API", docs: "/docs" }));
app.get("/docs", (_req, res) => res.type("html").send(require("fs").readFileSync(require("path").join(__dirname, "../docs.html"), "utf8")));
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message || "Internal server error" });
});
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Task API listening at http://localhost:${port}`));
