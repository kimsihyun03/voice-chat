const fs = require('fs');
const { stt, chat } = require('../service/chatService');

module.exports = async (req, res) => {
  const filePath = req.file.path;
  const userId = req.body.userId || 1;

  try {
    const userText = await stt(filePath);
    const gptText = await chat(userText, userId);

    res.json({ userText, gptText });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Voice processing failed" });
  } finally {
    fs.unlink(filePath, () => {});
  }
};
