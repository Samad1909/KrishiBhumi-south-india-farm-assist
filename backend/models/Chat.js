const mongoose = require("mongoose");

module.exports = mongoose.model("Chat", new mongoose.Schema({
  userId: String,
  query: String,
  response: String
}, { timestamps: true }));