const axios = require("axios");
const { selectBestMaintenanceTasks } = require("../services/scheduler.service");
const { createLog } = require("../services/logger.service");

const getProtectedApiHeaders = () => ({
  Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
});

const getOptimizedSchedule = async (req, res) => {
  try {
    if (!process.env.BASE_URL || !process.env.ACCESS_TOKEN) {
      return res.status(500).json({
        success: false,
        message: "BASE_URL or ACCESS_TOKEN is missing in .env file"
      });
    }

    await createLog(
      "backend",
      "info",
      "controller",
      "Vehicle scheduling request processing started"
    );

    const headers = getProtectedApiHeaders();

    const [depotResponse, vehicleResponse] = await Promise.all([
      axios.get(`${process.env.BASE_URL}/depots`, { headers, timeout: 15000 }),
      axios.get(`${process.env.BASE_URL}/vehicles`, { headers, timeout: 15000 })
    ]);

    const depots = depotResponse.data?.depots || [];
    const vehicles = vehicleResponse.data?.vehicles || [];

    const optimizedSchedules = depots.map((depot) => {
      const mechanicHours = Number(depot.MechanicHours || depot.mechanicHours || 0);
      const bestPlan = selectBestMaintenanceTasks(vehicles, mechanicHours);

      return {
        depotId: depot.ID || depot.id,
        mechanicHours,
        selectedTasks: bestPlan.selectedTasks,
        totalDuration: bestPlan.totalDuration,
        totalImpact: bestPlan.totalImpact
      };
    });

    await createLog(
      "backend",
      "info",
      "controller",
      "Vehicle scheduling completed successfully"
    );

    res.status(200).json({
      success: true,
      message: "Optimized vehicle maintenance schedule generated successfully",
      data: optimizedSchedules
    });
  } catch (error) {
    await createLog(
      "backend",
      "error",
      "controller",
      error.response?.data?.message || error.message
    );

    res.status(error.response?.status || 500).json({
      success: false,
      message: "Unable to generate optimized schedule",
      error: error.response?.data || error.message
    });
  }
};

module.exports = { getOptimizedSchedule };
