const express = require("express");
const router = express.Router();
const ChatHistory = require("../models/chatHistory");

router.post("/chat-history", async (req, res) => {
  try {
    const { userId, message } = req.body;

    const existingHistory = await ChatHistory.findOne({ userId });

    const newMessage = {
      type: message.type,
      text: message.text,
      timestamp: new Date(),
    };

    if (existingHistory) {
      existingHistory.chat.push(newMessage);
      await existingHistory.save();
    } else {
      const newHistory = new ChatHistory({
        userId,
        chat: [newMessage],
      });
      await newHistory.save();
    }

    res.status(201).json({ success: true, message: "Chat saved." });
  } catch (err) {
    console.error("Chat history error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

module.exports = router;
