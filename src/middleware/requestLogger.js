const { createLog } = require("../services/logger.service");

const requestLogger = async (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} - ${new Date().toISOString()}`);

  createLog(
    "backend",
    "info",
    "middleware",
    `${req.method} request received at ${req.originalUrl}`
  );

  next();
};

module.exports = requestLogger;
