const normalizeTask = (task) => ({
  taskId: task.TaskID || task.taskId || task.id,
  duration: Number(task.Duration || task.duration || 0),
  impact: Number(task.Impact || task.impact || 0)
});

const selectBestMaintenanceTasks = (vehicleTasks, mechanicHours) => {
  const capacity = Math.max(0, Math.floor(Number(mechanicHours || 0)));
  const tasks = vehicleTasks
    .map(normalizeTask)
    .filter((task) => task.taskId && task.duration > 0 && task.impact >= 0);

  const taskCount = tasks.length;

  const dp = Array.from({ length: taskCount + 1 }, () =>
    Array(capacity + 1).fill(0)
  );

  for (let i = 1; i <= taskCount; i++) {
    const current = tasks[i - 1];

    for (let hour = 0; hour <= capacity; hour++) {
      const skipCurrent = dp[i - 1][hour];
      let takeCurrent = 0;

      if (current.duration <= hour) {
        takeCurrent = current.impact + dp[i - 1][hour - current.duration];
      }

      dp[i][hour] = Math.max(skipCurrent, takeCurrent);
    }
  }

  const selectedTasks = [];
  let remainingHours = capacity;

  for (let i = taskCount; i > 0; i--) {
    if (dp[i][remainingHours] !== dp[i - 1][remainingHours]) {
      const selected = tasks[i - 1];
      selectedTasks.push(selected);
      remainingHours -= selected.duration;
    }
  }

  selectedTasks.reverse();

  const totalDuration = selectedTasks.reduce((sum, task) => sum + task.duration, 0);
  const totalImpact = selectedTasks.reduce((sum, task) => sum + task.impact, 0);

  return {
    selectedTasks,
    totalDuration,
    totalImpact
  };
};

module.exports = { selectBestMaintenanceTasks };
