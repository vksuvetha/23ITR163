const express = require("express");
const scheduleRoutes = require("./routes/schedule.routes");
const requestLogger = require("./middleware/requestLogger");

const app = express();

app.use(express.json());
app.use(requestLogger);

app.get("/", (req, res) => {
  res.status(200).send("Vehicle Maintenance Scheduler Microservice is running");
});

app.use("/api/schedule", scheduleRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

module.exports = app;
