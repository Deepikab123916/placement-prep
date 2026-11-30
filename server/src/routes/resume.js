const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

// Store uploaded PDF temporarily in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

// Analyze resume
router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume.",
      });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text;

    if (!resumeText.trim()) {
      return res.status(400).json({
        message: "Could not extract text. Please upload a text-based PDF.",
      });
    }

    const skillList = [
      "C", "C++", "Java", "Python", "JavaScript",
      "React", "Node.js", "Express", "MongoDB",
      "SQL", "HTML", "CSS", "Git", "GitHub",
      "Data Structures", "Algorithms",
      "Communication", "Leadership", "Problem Solving",
      "Machine Learning", "Artificial Intelligence",
      "Data Analysis", "DBMS", "Operating Systems",
    ];

    const resumeLower = resumeText.toLowerCase();

    const foundSkills = skillList.filter((skill) => {
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, "i");
      return regex.test(resumeText);
    });

    const missingSkills = skillList.filter(
      (skill) => !foundSkills.includes(skill)
    );

    const score = Math.round(
      (foundSkills.length / skillList.length) * 100
    );

    const suggestions = [];

    if (!resumeLower.includes("education")) {
      suggestions.push("Add a clearly labelled Education section.");
    }

    if (!resumeLower.includes("experience")) {
      suggestions.push("Add an Experience or Internship section if applicable.");
    }

    if (!resumeLower.includes("project")) {
      suggestions.push("Include relevant academic or personal projects.");
    }

    if (!resumeLower.includes("skills")) {
      suggestions.push("Add a dedicated Skills section.");
    }

    if (foundSkills.length < 5) {
      suggestions.push("Include more relevant technical and soft skills where accurate.");
    }

    res.json({
      message: "Resume analyzed successfully.",
      fileName: req.file.originalname,
      extractedText: resumeText,
      foundSkills,
      missingSkills,
      atsScore: score,
      suggestions,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);

    res.status(500).json({
      message: "Could not analyze resume.",
    });
  }
});

module.exports = router;