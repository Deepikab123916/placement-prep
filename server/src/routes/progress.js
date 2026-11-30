const express = require("express");
const Attempt = require("../models/Attempt");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// Log an attempt (aptitude test, interview practice, resume score)
router.post("/", async (req, res, next) => {
  try {
    const { type, topic, score, total } = req.body;
    if (!type || !topic || score == null || !total)
      return res.status(400).json({ message: "type, topic, score and total are required" });
    if (score > total)
      return res.status(400).json({ message: "score cannot exceed total" });

    const attempt = await Attempt.create({ user: req.user._id, type, topic, score, total });
    res.status(201).json(attempt);
  } catch (err) {
    next(err);
  }
});

// Recent attempts
router.get("/", async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(attempts);
  } catch (err) {
    next(err);
  }
});

// Dashboard aggregates
router.get("/summary", async (req, res, next) => {
  try {
    const match = { user: req.user._id };

    const [overall, byTopic, byDay] = await Promise.all([
      Attempt.aggregate([
        { $match: match },
        {
          $group: {
            _id: null,
            attempts: { $sum: 1 },
            score: { $sum: "$score" },
            total: { $sum: "$total" },
          },
        },
      ]),
      Attempt.aggregate([
        { $match: match },
        {
          $group: {
            _id: "$topic",
            attempts: { $sum: 1 },
            score: { $sum: "$score" },
            total: { $sum: "$total" },
          },
        },
        { $project: { topic: "$_id", _id: 0, attempts: 1, accuracy: { $multiply: [{ $divide: ["$score", "$total"] }, 100] } } },
        { $sort: { accuracy: 1 } },
      ]),
      Attempt.aggregate([
        { $match: match },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            score: { $sum: "$score" },
            total: { $sum: "$total" },
            attempts: { $sum: 1 },
          },
        },
        { $project: { date: "$_id", _id: 0, attempts: 1, accuracy: { $multiply: [{ $divide: ["$score", "$total"] }, 100] } } },
        { $sort: { date: 1 } },
        { $limit: 30 },
      ]),
    ]);

    const o = overall[0];
    res.json({
      attempts: o ? o.attempts : 0,
      accuracy: o ? Math.round((o.score / o.total) * 100) : 0,
      byTopic: byTopic.map((t) => ({ ...t, accuracy: Math.round(t.accuracy) })),
      byDay: byDay.map((d) => ({ ...d, accuracy: Math.round(d.accuracy) })),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
