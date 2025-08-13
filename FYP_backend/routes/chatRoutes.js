// routes/chatRoutes.js

const express = require("express");
const router = express.Router();
const PersonalInsightHistory = require('../models/chat');

router.post("/personal-chat-history", async (req, res) => {
  const { userId } = req.body;

  try {
    const chatDoc = await PersonalInsightHistory.findOne({ userId });

    if (!chatDoc) {
      return res.status(404).json({ message: "No chat history found for this user" });
    }

    res.json({ chats: chatDoc.chat });
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({ message: "Server error while fetching chat history" });
  }
});

router.delete("/personal-chat-history/message", async (req, res) => {
  const { userId, messageId } = req.query;

  if (!userId || !messageId) {
    return res.status(400).json({ message: "Missing userId or messageId in query parameters" });
  }

  try {
    const result = await PersonalInsightHistory.updateOne(
      { userId },
      { $pull: { chat: { _id: messageId } } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "No matching message found to delete" });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    console.error("Error deleting chat message:", error);
    res.status(500).json({ message: "Server error while deleting chat message" });
  }
});


module.exports = router;
