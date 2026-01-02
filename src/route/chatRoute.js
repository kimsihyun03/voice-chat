const express = require("express");
const router = express.Router();
const { handleChat } = require("../service/chatService");


router.post("/send", async (req, res) => {
try {
const reply = await handleChat(req.body);
res.json({ reply });
} catch (err) {
res.status(500).json({ error: "Chat failed" });
}
});


module.exports = router;