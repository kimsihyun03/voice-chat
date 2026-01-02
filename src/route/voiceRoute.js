const express = require("express");
const router = express.Router();
const { sttFromFile, gptReply } = require("../service/sttTtsService");


router.post("/upload", async (req, res) => {
try {
const audio = req.files.audio;
const savePath = `uploads/${Date.now()}.wav`;
await audio.mv(savePath);


const userText = await sttFromFile(savePath);
const gptText = await gptReply(userText);


res.json({ userText, gptText });
} catch (err) {
res.status(500).json({ error: "Voice processing failed" });
}
});


module.exports = router;