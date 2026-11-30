const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

const skillList = [
  "C", "C++", "Java", "Python", "JavaScript",
  "React", "Node.js", "Express", "MongoDB",
  "SQL", "HTML", "CSS", "Git", "GitHub",
  "Data Structures", "Algorithms",
  "Communication", "Leadership", "Problem Solving",
  "Machine Learning", "Artificial Intelligence",
  "Data Analysis", "DBMS", "Operating Systems",
];

const containsSkill = (text, skill) => {
  const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(
    `(^|[^a-z0-9])${escaped}($|[^a-z0-9])`,
    "i"
  );
  return regex.test(text);
};

// Compare resume with job description
router.post("/match", upload.single("resume"), async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload your PDF resume.",
      });
    }

    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({
        message: "Please enter a job description.",
      });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text;

    if (!resumeText.trim()) {
      return res.status(400).json({
        message: "Could not extract text from this PDF.",
      });
    }

    const resumeSkills = skillList.filter((skill) =>
      containsSkill(resumeText, skill)
    );

    const requiredSkills = skillList.filter((skill) =>
      containsSkill(jobDescription, skill)
    );

    const matchedSkills = requiredSkills.filter((skill) =>
      resumeSkills.includes(skill)
    );

    const missingSkills = requiredSkills.filter(
      (skill) => !resumeSkills.includes(skill)
    );

    const matchPercentage = requiredSkills.length
      ? Math.round(
          (matchedSkills.length / requiredSkills.length) * 100
        )
      : 0;

    const suggestions = missingSkills.map(
      (skill) => `Consider learning or highlighting ${skill} if relevant to your experience.`
    );

    res.json({
      message: "Job matching completed successfully.",
      matchPercentage,
      matchedSkills,
      missingSkills,
      resumeSkills,
      requiredSkills,
      suggestions,
    });
  } catch (error) {
    console.error("Job matching error:", error);

    res.status(500).json({
      message: "Could not compare resume with job description.",
    });
  }
});

module.exports = router;