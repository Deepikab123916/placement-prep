require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env"),
});

const { GoogleGenAI } = require("@google/genai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing from server/.env");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateAI(prompt) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
      });

      return response.text;

    } catch (error) {
      const status = Number(error.status || error.code);

      if ([500, 502, 503, 504].includes(status) && attempt < maxAttempts) {
        console.log(
          "Gemini temporarily unavailable. Retrying attempt " +
          (attempt + 1) + " of " + maxAttempts
        );

        await wait(attempt * 2000);
        continue;
      }

      if (status === 503) {
        throw new Error(
          "AI service is busy. Please try again in a few minutes."
        );
      }

      if (status === 429) {
        throw new Error(
          "AI usage limit reached. Please try again later."
        );
      }

      throw error;
    }
  }

  throw new Error("Unable to generate AI response.");
}

module.exports = { generateAI };