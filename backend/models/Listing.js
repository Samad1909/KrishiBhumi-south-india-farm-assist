const mongoose = require("mongoose");

module.exports = mongoose.model("Listing", new mongoose.Schema({
  userId: String,
  title: String,
  location: String,
  acres: Number,
  price: Number,
  type: String,
  yieldAmount: String,
  yieldUnit: String,
  phone: String,
  images: [String],
  status: { type: String, default: "active" },
  views: { type: Number, default: 0 }
}, { timestamps: true }));
