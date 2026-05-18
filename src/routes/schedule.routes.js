const express = require("express");
const { getOptimizedSchedule } = require("../controllers/schedule.controller");

const router = express.Router();

router.get("/", getOptimizedSchedule);

module.exports = router;
