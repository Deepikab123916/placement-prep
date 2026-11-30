const express = require("express");
const protect = require("../middleware/auth");
const Submission = require("../models/Submission");

const router = express.Router();

router.use(protect);

// Get the logged-in user's submission history
router.get("/", async (req, res) => {
  try {
    const submissions = await Submission.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(submissions);
  } catch (error) {
    console.error("Submission history error:", error);
    res.status(500).json({
      message: "Could not fetch submission history.",
    });
  }
});

module.exports = router;