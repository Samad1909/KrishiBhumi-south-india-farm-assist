const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    location: { type: String, default: "" },
    acres: { type: String, default: "" },
    price: { type: String, default: "" },
    type: { type: String, default: "sale" },
    imagePaths: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);
