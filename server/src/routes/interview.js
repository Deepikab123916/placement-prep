const express = require("express");
const protect = require("../middleware/auth");
const { generateAI } = require("../config/gemini");

const router = express.Router();

router.use(protect);

// Generate interview questions
router.post("/generate", async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    if (!role || !difficulty) {
      return res.status(400).json({
        message: "Role and difficulty are required",
      });
    }

    const prompt = `
      Generate 5 technical interview questions for a ${role} position.
      Difficulty: ${difficulty}.

      Return only a JSON array:
      [
        {
          "question": "Question text",
          "topic": "Topic name"
        }
      ]
    `;

    const result = await generateAI(prompt);

    const cleaned = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const questions = JSON.parse(cleaned);

    res.json({ questions });
  } catch (error) {
    console.error("Interview generation error:", error);
    res.status(500).json({
      message: "Could not generate interview questions",
    });
  }
});
// Generate an answer for an interview question
router.post("/answer", async (req, res) => {
  try {
    const { question, role } = req.body;

    if (!question) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    const prompt = `
      You are an experienced technical interviewer.

      Generate a clear and interview-ready answer
      for the following question.

      Job Role: ${role || "Software Developer"}
      Question: ${question}

      Include:
      1. A simple explanation.
      2. Important technical points.
      3. A practical example wherever relevant.

      Keep the answer beginner-friendly and easy to understand.
    `;

    const answer = await generateAI(prompt);

    res.json({ answer });
  } catch (error) {
    console.error("Answer generation error:", error);

    res.status(500).json({
      message: "Could not generate answer",
    });
  }
});

module.exports = router;