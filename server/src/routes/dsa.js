const express = require("express");
const protect = require("../middleware/auth");
const { generateAI } = require("../config/gemini");

const router = express.Router();

router.use(protect);

// Generate AI hints for DSA questions
router.post("/hint", async (req, res) => {
  try {
    const { title, description, example } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Question title and description are required",
      });
    }

    const prompt = `
      You are an experienced DSA mentor.

      Help a student solve this coding problem.

      Problem: ${title}
      Description: ${description}
      Example: ${example || "Not provided"}

      Give 2-3 helpful hints.
      Do not reveal the complete solution or code.
      Encourage the student to think independently.
      Keep the explanation beginner-friendly.
    `;

    const hint = await generateAI(prompt);

    res.json({ hint });
  } catch (error) {
    console.error("DSA hint error:", error);

    res.status(500).json({
      message: "Could not generate AI hint",
    });
  }
});
// Generate AI solution explanation
router.post("/explain", async (req, res) => {
  try {
    const { title, description, example } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Question title and description are required",
      });
    }

    const prompt = `
      You are an experienced DSA mentor.

      Explain how to solve this coding problem:
      
      Problem: ${title}
      Description: ${description}
      Example: ${example || "Not provided"}

      Explain in this format:

      1. Approach: Explain the logic.
      2. Step-by-step explanation: Explain how the solution works.
      3. Time Complexity: Explain the time complexity.
      4. Space Complexity: Explain the space complexity.
      5. C++ Code: Provide clean and beginner-friendly C++ code.

      Keep everything simple and easy for a beginner to understand.
    `;

    const explanation = await generateAI(prompt);

    res.json({ explanation });
  } catch (error) {
    console.error("DSA explanation error:", error);

    res.status(500).json({
      message: "Could not generate AI solution explanation",
    });
  }
});

module.exports = router;