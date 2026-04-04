const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");

// GET /api/chat
router.get("/", async (_req, res) => {
  try {
    const chats = await Chat.find().sort({ timestamp: -1 }).limit(50);
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/chat
router.post("/", async (req, res) => {
  try {
    const chat = await Chat.create(req.body);
    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
