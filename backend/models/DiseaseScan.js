const mongoose = require("mongoose");

module.exports = mongoose.model("DiseaseScan", new mongoose.Schema({
  userId: String,
  imageUrl: String,
  prediction: String,
  confidence: Number,
  crop: String
}, { timestamps: true }));