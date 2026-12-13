const jwt = require("jsonwebtoken");
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return res.status(401).json({ success: false, message: "Authentication required. Send Bearer token." });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "development-secret-change-me");
    next();
  } catch (_error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}
module.exports = { requireAuth };
