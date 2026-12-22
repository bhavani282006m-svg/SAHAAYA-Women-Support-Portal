const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }
  try {
    req.admin = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired session" });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.admin?.role !== "admin") {
    return res.status(403).json({ message: "Administrator access required" });
  }
  next();
};

const requireUser = (req, res, next) => {
  if (req.admin?.role !== "user") {
    return res.status(403).json({ message: "User access required" });
  }
  next();
};

module.exports = { protect, requireAdmin, requireUser };
