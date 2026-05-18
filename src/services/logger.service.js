const axios = require("axios");

const allowedPackages = new Set([
  "cache",
  "controller",
  "cron_job",
  "db",
  "domain",
  "handler",
  "repository",
  "route",
  "service",
  "auth",
  "config",
  "middleware",
  "utils"
]);

const allowedLevels = new Set(["debug", "info", "warn", "error", "fatal"]);

const createLog = async (stack, level, packageName, message) => {
  try {
    const safeLevel = allowedLevels.has(level) ? level : "info";
    const safePackage = allowedPackages.has(packageName) ? packageName : "utils";

    if (!process.env.ACCESS_TOKEN) {
      console.log(`[LOG-SKIPPED] ${safeLevel} ${safePackage}: ${message}`);
      return;
    }

    await axios.post(
      `${process.env.BASE_URL}/logs`,
      {
        stack,
        level: safeLevel,
        package: safePackage,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
        },
        timeout: 10000
      }
    );
  } catch (error) {
    console.log("External log API failed:", error.response?.data || error.message);
  }
};

module.exports = { createLog };
