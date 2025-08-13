const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  type: { type: String, enum: ['sent', 'received'], required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const chatHistorySchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  chat: [messageSchema],
});

module.exports = mongoose.model("Personalinsight_History", chatHistorySchema);
