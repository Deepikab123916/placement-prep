const express = require("express");
const protect = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.use(protect);

// Update daily coding streak
router.post("/update", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Use Indian Standard Time for daily tracking
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    if (user.lastActiveDate === today) {
      return res.json({
        message: "Today's activity is already recorded.",
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        totalActiveDays: user.totalActiveDays,
      });
    }

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);

    const yesterday = yesterdayDate.toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    if (user.lastActiveDate === yesterday) {
      user.currentStreak += 1;
    } else {
      user.currentStreak = 1;
    }

    user.longestStreak = Math.max(
      user.longestStreak,
      user.currentStreak
    );

    user.totalActiveDays += 1;
    user.lastActiveDate = today;

    await user.save();

    res.json({
      message: "Coding streak updated!",
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      totalActiveDays: user.totalActiveDays,
    });
  } catch (error) {
    console.error("Streak update error:", error);
    res.status(500).json({ message: "Could not update coding streak." });
  }
});

// Get current coding streak
router.get("/", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json({
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      totalActiveDays: user.totalActiveDays,
      lastActiveDate: user.lastActiveDate,
    });
  } catch (error) {
    res.status(500).json({ message: "Could not fetch coding streak." });
  }
});

module.exports = router;