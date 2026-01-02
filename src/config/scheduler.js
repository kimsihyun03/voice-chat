const { getPendingSchedules, sendScheduleNotification } = require("../service/scheduleService");


function start() {
setInterval(async () => {
try {
const schedules = await getPendingSchedules();
for (const schedule of schedules) {
await sendScheduleNotification(schedule);
}
} catch (err) {
console.error("[Scheduler] Error:", err);
}
}, 60 * 1000);
}


module.exports = { start };