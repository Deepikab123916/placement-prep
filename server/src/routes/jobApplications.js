const express = require("express");
const protect = require("../middleware/auth");
const JobApplication = require("../models/JobApplication");

const router = express.Router();

router.use(protect);

// Add a job application
router.post("/", async (req, res) => {
  try {
    const { company, role, applicationDate, status, interviewDate, notes } = req.body;

    if (!company || !role) {
      return res.status(400).json({
        message: "Company name and job role are required.",
      });
    }

    const application = await JobApplication.create({
      user: req.user._id,
      company,
      role,
      applicationDate,
      status,
      interviewDate,
      notes,
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: "Could not add job application." });
  }
});

// Get all job applications
router.get("/", async (req, res) => {
  try {
    const applications = await JobApplication.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch applications." });
  }
});

// Update a job application
router.put("/:id", async (req, res) => {
  try {
    const application = await JobApplication.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: "Could not update application." });
  }
});

// Delete a job application
router.delete("/:id", async (req, res) => {
  try {
    const application = await JobApplication.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    res.json({ message: "Application deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete application." });
  }
});

module.exports = router;