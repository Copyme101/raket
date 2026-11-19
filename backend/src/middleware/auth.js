const jwt = require("jsonwebtoken");

// ✅ Extracted from auth.js, conversations.js, feed.js, workerPosts.js, jobs.js
// Usage: const { verifyToken } = require("../middleware/auth");
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = { verifyToken };
