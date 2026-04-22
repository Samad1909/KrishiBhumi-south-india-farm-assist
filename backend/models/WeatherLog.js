const mongoose = require("mongoose");

module.exports = mongoose.model("WeatherLog", new mongoose.Schema({
  userId: String,
  location: String,
  temperature: Number,
  humidity: Number,
  rainChance: Number,
  advisory: String,
  date: String
}, { timestamps: true }));