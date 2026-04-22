const mongoose = require("mongoose");

module.exports = mongoose.model("User", new mongoose.Schema({
  name: String,
  phone: String,
  role: { type: String, default: "farmer" },
  location: String,
  district: String,
  pincode: String,
  crops: [String]
}, { timestamps: true }));