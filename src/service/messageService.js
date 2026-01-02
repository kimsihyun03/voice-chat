const pool = require("../config/db");

async function saveMessage({ userId, role, content }) {
  await pool.query(
    "INSERT INTO chat_message (user_id, role, content) VALUES (?, ?, ?)",
    [userId, role, content]
  );
}

module.exports = { saveMessage };
