const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET /api/profile — returns the first (single-user) profile
router.get("/", async (_req, res) => {
  try {
    let user = await User.findOne();
    if (!user) {
      user = await User.create({});
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/profile — create or update profile
router.post("/", async (req, res) => {
  try {
    const { name, phone, location, district, pincode, crops } = req.body;
    let user = await User.findOne();
    if (user) {
      Object.assign(user, { name, phone, location, district, pincode, crops });
      await user.save();
    } else {
      user = await User.create({ name, phone, location, district, pincode, crops });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
