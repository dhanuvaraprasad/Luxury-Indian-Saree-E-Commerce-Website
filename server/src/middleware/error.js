export function notFound(_req, res) {
  res.status(404).json({ message: "Route not found." });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || (err.code === "LIMIT_FILE_SIZE" ? 413 : err.code === 11000 ? 409 : err.name === "ValidationError" || err.name === "CastError" ? 400 : 500);
  const message = status >= 500 ? "Server error. Please try again." : err.message || "Request could not be completed.";
  res.status(status).json({ message });
}
