// middleware/requestLogger.js
// Middleware custom (FR-08): mencatat method, endpoint, dan waktu tiap request.

function requestLogger(req, res, next) {
  const timestamp = new Date().toLocaleString("id-ID", {
    dateStyle: "short",
    timeStyle: "medium",
  });
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = requestLogger;
