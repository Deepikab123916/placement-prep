const express = require("express");
const protect = require("../middleware/auth");
const Submission = require("../models/Submission");

const router = express.Router();

router.use(protect);

router.post("/run", async (req, res) => {
  try {
    const { sourceCode, stdin = "", language = "cpp" } = req.body;
const languageIds = {
  cpp: 54,
  python: 71,
  java: 62,
};

const languageId = languageIds[language];

if (!languageId) {
  return res.status(400).json({ message: "Unsupported programming language." });
}
    if (!sourceCode || typeof sourceCode !== "string") {
      return res.status(400).json({ message: "Please provide C++ code." });
    }

    const submissionResponse = await fetch(
      "https://ce.judge0.com/submissions?base64_encoded=false&wait=false",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: sourceCode,
         language_id: languageId,
          stdin,
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!submissionResponse.ok) {
      throw new Error("Could not submit code to the compiler.");
    }

    const submission = await submissionResponse.json();
    const token = submission.token;

    if (!token) {
      throw new Error("Compiler did not return a submission token.");
    }

    let result;

    for (let i = 0; i < 12; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const resultResponse = await fetch(
        `https://ce.judge0.com/submissions/${token}?base64_encoded=false&fields=stdout,stderr,compile_output,message,status`,
        { signal: AbortSignal.timeout(10000) }
      );

      if (!resultResponse.ok) {
        throw new Error("Could not retrieve the execution result.");
      }

      result = await resultResponse.json();

      if (result.status && result.status.id > 2) {
        break;
      }
    }

    if (!result || !result.status || result.status.id <= 2) {
      return res.status(504).json({
        message: "Code execution timed out. Please try again.",
      });
    }

    const output =
  result.stdout ||
  result.stderr ||
  result.compile_output ||
  result.message ||
  "Program executed successfully with no output.";

await Submission.create({
  user: req.user._id,
  language,
  sourceCode,
  stdin,
  output,
  status: result.status.description,
});

res.json({
  stdout: result.stdout || "",
  stderr: result.stderr || "",
  compileOutput: result.compile_output || "",
  message: result.message || "",
  status: result.status.description,
});
  } catch (error) {
    console.error("Code execution error:", error.message);
    res.status(500).json({
      message: error.message || "Code execution failed.",
    });
  }
});

module.exports = router;