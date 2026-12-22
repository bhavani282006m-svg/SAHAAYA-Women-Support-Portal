const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.name === "CastError") return res.status(404).json({ message: "Resource not found" });
  if (err.code === 11000) return res.status(409).json({ message: "An account with that email already exists" });
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((item) => item.message)
    });
  }
  res.status(err.statusCode || 500).json({ message: err.message || "Internal server error" });
};

module.exports = errorHandler;
