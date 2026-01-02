const express = require('express');
const router = express.Router();
const chatService = require('../service/chatService');

router.post('/send', async (req, res) => {
    const request = req.body;
    try {
        const reply = await chatService.handleChat(request);
        res.json({ reply });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Chat error' });
    }
});

module.exports = router;
