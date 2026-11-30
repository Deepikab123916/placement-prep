const express = require("express");
const protect = require("../middleware/auth");
const RoadmapTask = require("../models/RoadmapTask");

const router = express.Router();

router.use(protect);

// Add a roadmap task
router.post("/", async (req, res) => {
  try {
    const { title, category, dueDate, notes } = req.body;

    if (!title || !category) {
      return res.status(400).json({
        message: "Task title and category are required.",
      });
    }

    const task = await RoadmapTask.create({
      user: req.user._id,
      title,
      category,
      dueDate: dueDate || null,
      notes,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Could not add roadmap task." });
  }
});

// Get all roadmap tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await RoadmapTask.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch roadmap tasks." });
  }
});

// Update a roadmap task
router.put("/:id", async (req, res) => {
  try {
    const task = await RoadmapTask.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Could not update roadmap task." });
  }
});

// Delete a roadmap task
router.delete("/:id", async (req, res) => {
  try {
    const task = await RoadmapTask.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete roadmap task." });
  }
});

module.exports = router;