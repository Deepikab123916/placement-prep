const express = require("express");
const protect = require("../middleware/auth");
const InterviewAttempt = require("../models/InterviewAttempt");

const router = express.Router();

router.use(protect);

// Save an interview practice rating
router.post("/", async (req, res) => {
  try {
    const { role, difficulty, question, topic, rating } = req.body;

    if (!role || !difficulty || !question || !rating) {
      return res.status(400).json({
        message: "Please provide all required fields.",
      });
    }

    if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
      return res.status(400).json({
        message: "Invalid difficulty.",
      });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5.",
      });
    }

    const attempt = await InterviewAttempt.create({
      user: req.user._id,
      role,
      difficulty,
      question,
      topic: topic || "General",
      rating,
    });

    res.status(201).json({
      message: "Interview practice saved successfully!",
      attempt,
    });
  } catch (error) {
    console.error("Interview save error:", error);
    res.status(500).json({
      message: "Could not save interview practice.",
    });
  }
});

// Get interview analytics
router.get("/summary", async (req, res) => {
  try {
    const attempts = await InterviewAttempt.find({
      user: req.user._id,
    }).sort({ createdAt: 1 });

    const totalAttempts = attempts.length;

    const averageRating = totalAttempts
      ? Number(
          (
            attempts.reduce((sum, item) => sum + item.rating, 0) /
            totalAttempts
          ).toFixed(2)
        )
      : 0;

    const topicMap = {};

    attempts.forEach((item) => {
      if (!topicMap[item.topic]) {
        topicMap[item.topic] = { total: 0, count: 0 };
      }

      topicMap[item.topic].total += item.rating;
      topicMap[item.topic].count += 1;
    });

    const byTopic = Object.entries(topicMap).map(([topic, data]) => ({
      topic,
      averageRating: Number((data.total / data.count).toFixed(2)),
    }));

    byTopic.sort((a, b) => b.averageRating - a.averageRating);

    res.json({
      totalAttempts,
      averageRating,
      strongestTopic: byTopic[0]?.topic || "—",
      weakestTopic: byTopic[byTopic.length - 1]?.topic || "—",
      byTopic,
      history: attempts,
    });
  } catch (error) {
    console.error("Interview analytics error:", error);
    res.status(500).json({
      message: "Could not fetch interview analytics.",
    });
  }
});

module.exports = router;