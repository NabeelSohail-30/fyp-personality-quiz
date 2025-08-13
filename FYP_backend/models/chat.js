const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  type: String,          // "sent" or "received"
  text: String,
  timestamp: Date
});

const personalInsightSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  chat: [chatSchema]
});

module.exports = mongoose.model("personalinsight_histories", personalInsightSchema);
