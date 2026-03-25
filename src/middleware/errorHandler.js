const { ValidationError, UniqueConstraintError, DatabaseError } = require("sequelize");

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  // Sequelize validation errors
  if (err instanceof ValidationError) {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Sequelize unique constraint (duplicate)
  if (err instanceof UniqueConstraintError) {
    const field = Object.keys(err.fields)[0];
    return res.status(409).json({ message: `${field} already exists` });
  }

  // Sequelize DB errors
  if (err instanceof DatabaseError)
    return res.status(400).json({ message: "Database error", error: err.message });

  // JWT errors
  if (err.name === "JsonWebTokenError")
    return res.status(401).json({ message: "Invalid token" });
  if (err.name === "TokenExpiredError")
    return res.status(401).json({ message: "Token expired" });

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal server error",
  });
};

module.exports = errorHandler;