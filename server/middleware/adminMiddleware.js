/*
  Since authMiddleware.js already decodes the JWT and sets
  req.user = { userId, role }, we don't need a DB lookup here —
  just check the role that's already on the token.

  Usage:
    const protect = require("../middleware/authMiddleware");
    const isAdmin = require("../middleware/adminMiddleware");

    router.get("/admin/dashboard", protect, isAdmin, getDashboard);
*/

const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};

module.exports = isAdmin;