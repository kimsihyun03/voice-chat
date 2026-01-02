const pool = require("../config/db");
const { getChannel } = require("../config/rabbit");


async function getPendingSchedules() {
const [rows] = await pool.query(
`SELECT * FROM schedules WHERE notified = 0 AND schedule_time <= NOW()`
);
return rows;
}


async function sendScheduleNotification(schedule) {
const channel = await getChannel();


const msg = `⏰ 알림: ${schedule.title} - ${schedule.schedule_time}`;
channel.sendToQueue("chat_queue", Buffer.from(msg));


await pool.query(`UPDATE schedules SET notified = 1 WHERE id = ?`, [schedule.id]);


console.log("[Scheduler] Notified:", msg);
}


module.exports = { getPendingSchedules, sendScheduleNotification };