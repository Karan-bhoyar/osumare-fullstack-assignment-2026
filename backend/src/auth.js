const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Demo credentials for assignment testing. Replace with a database in production.
const demoUser = { id: "1", email: "admin@osumare.com", passwordHash: bcrypt.hashSync("Osumare@123", 10), role: "admin" };
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string")
    return res.status(400).json({ success: false, message: "Email and password are required" });
  if (email.toLowerCase() !== demoUser.email || !bcrypt.compareSync(password, demoUser.passwordHash))
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  const token = jwt.sign({ id: demoUser.id, email: demoUser.email, role: demoUser.role },
    process.env.JWT_SECRET || "development-secret-change-me", { expiresIn: "2h" });
  res.json({ success: true, token, tokenType: "Bearer", expiresIn: "2h" });
});
module.exports = router;
