const express = require("express");
const Feedback = require("../models/Feedback");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { category, message } = req.body;

  const feedback = new Feedback({ category, message });
  await feedback.save();

  res.json({ msg: "Feedback submitted anonymously" });
});

module.exports = router;
